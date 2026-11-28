---
layout: post
title: "LLM 추론의 10년"
date: 2026-11-28 22:00:00 +0900
author: 정하성
categories: [Blog]
tags: [LLM, 추론, 트랜스포머, KV캐시, HBM, 메모리, MLA, MoE, 예측디코딩, MTP, 선형어텐션, DeltaNet, 루프트랜스포머, 애니메이션]
excerpt: "1733년 영국 랭커셔의 직조공 존 케이는 플라잉 셔틀이라는 장치로 특허를 받았습니다. 그때까지 베틀에서는 씨실을 감은 북을 한 손에서 다른 손으로 직접 넘겨야 했는데, 케이의 장치는 끈을 당기면…"
banner_image: "/assets/images/posts/2026-11-28-llm-inference-decade.jpg"
image: "/assets/images/posts/2026-11-28-llm-inference-decade.jpg"
---

![](/assets/images/posts/2026-11-28-llm-inference-decade.jpg)


1733년 영국 랭커셔의 직조공 존 케이는 플라잉 셔틀이라는 장치로 특허를 받았습니다. 그때까지 베틀에서는 씨실을 감은 북을 한 손에서 다른 손으로 직접 넘겨야 했는데, 케이의 장치는 끈을 당기면 북이 베틀 위를 날아가게 만들었습니다. 직조공 한 사람이 짜는 천의 양은 두 배 가까이 늘었습니다. 그러자 전에 없던 문제가 생겼습니다. 천을 짜는 속도를 실을 잣는 속도가 따라가지 못해 실이 모자라게 된 것입니다. 실은 여전히 물레 한 대에서 한 가닥씩 나오고 있었습니다.

실 부족은 다음 발명을 불렀습니다. 1760년대에 제임스 하그리브스의 제니 방적기와 리처드 아크라이트의 수력 방적기가 나왔고, 1779년에는 새뮤얼 크럼프턴의 뮬 방적기가 나왔습니다. 실이 넉넉해지자 이번에는 손으로 짜는 베틀이 실을 다 받아 내지 못했고, 1785년 에드먼드 카트라이트가 역직기로 특허를 받았습니다. 실과 천이 모두 기계로 넘어가자 솜에서 씨를 빼내는 일이 막혔고, 1793년 일라이 휘트니의 조면기가 그 자리를 풀었습니다. 60년 동안 막힌 곳은 한 번도 없어지지 않았습니다. 한 곳을 풀면 그 옆이 막혔고, 발명은 막힌 곳을 따라 옮겨 다녔습니다.

지난 10년 동안 LLM이 글을 읽고 쓰는 방식이 바뀌어 온 길도 이와 같다고 생각합니다. 처음 막혀 있던 곳은 계산이었습니다. 트랜스포머와 KV 캐시가 그 계산을 풀자 막힌 곳은 메모리로 옮겨 갔고, 그 뒤에 나온 추론 기술은 서빙 방식이든 어텐션 구조든 모델 압축이든 대부분 같은 메모리로 더 많이, 더 빨리 처리하는 방법을 찾은 결과입니다. 2026년 말 HBM이 몇 해 뒤 물량까지 팔렸다는 보도는 그 막힌 곳이 지금 어디인지를 보여 줍니다.

이 글은 그 과정을 순서대로 따라갑니다. 글 사이에 넣은 애니메이션은 각 절의 설명을 그림으로 옮긴 것입니다. 중간부터 애니메이션 오른쪽 아래에 메모리 게이지가 나타나는데, 기술이 메모리를 더 쓰면 차오르고 덜 쓰면 빠지니 함께 보시면 흐름을 잡기 쉽습니다.

## RNN에서 트랜스포머로

출발점은 RNN입니다. RNN은 문장을 단어 하나씩 순서대로 읽습니다. 단어 하나를 읽을 때마다 지금까지 읽은 내용을 담은 기억을 고쳐 쓰고, 그 기억을 다음 단어를 읽는 단계로 넘깁니다. 구조는 간단하지만 두 가지가 문제였습니다. 하나는 속도입니다. 앞 단어의 처리가 끝나야 다음 단어를 시작할 수 있어서 일을 여러 곳에 나눠 맡길 수 없습니다. GPU에는 동시에 계산할 수 있는 장치가 수천 개 있는데, RNN은 그 대부분을 놀려 두고 사실상 한 줄로만 일을 시켰습니다. 다른 하나는 망각입니다. 기억은 다음 단계로 넘어갈 때마다 조금씩 흐려져서, 문장이 길어지면 첫 단어의 정보가 거의 남지 않았습니다. LSTM 같은 개선형이 망각을 덜어 주기는 했지만 한 줄로 서서 읽는 방식은 그대로였습니다.

당시에는 이 두 문제 가운데 속도가 더 큰 걸림돌이었습니다. 모델을 키우고 더 많은 글을 읽히려면 학습에 드는 시간이 감당할 수 있는 수준이어야 하는데, 순서대로 읽는 구조에서는 GPU를 더 들여와도 한 문장을 읽는 시간이 줄지 않았습니다. 하드웨어는 이미 여러 일을 동시에 할 준비가 되어 있었고, 모델의 구조가 그것을 받아 주지 못하고 있었습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/00-rnn.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/00-rnn.html" target="_blank">▶ 전체화면</a></p>
2017년 구글 연구진이 발표한 트랜스포머는 순서대로 읽는 방식을 아예 버렸습니다. 핵심은 어텐션입니다. 문장 안의 모든 단어가 동시에 다른 모든 단어를 살펴보고, 자기에게 필요한 정보를 직접 가져옵니다. 이를 위해 단어마다 세 가지 벡터를 만듭니다. 내가 무엇을 찾는지를 담은 Q, 나를 소개하는 꼬리표인 K, 내가 건네줄 내용인 V입니다. 한 단어의 Q를 다른 단어들의 K와 맞춰 보고, 잘 맞는 단어일수록 그 단어의 V를 많이 가져와 합칩니다.

"고양이가 공을 쫓아 집까지 신나게 달렸다"라는 문장으로 보면 이렇습니다. 맨 끝의 "달렸다"는 누가 달렸는지를 알아야 뜻이 정해집니다. "달렸다"의 Q는 문장 안 모든 단어의 K와 견줘지고, 그 가운데 "고양이가"의 K와 가장 잘 맞습니다. 그래서 "달렸다"는 "고양이가"의 V를 가장 많이 가져오고, "신나게"나 "집까지"에서도 조금씩 가져옵니다. 이 일이 여섯 단어 모두에서 동시에 일어납니다.

이 계산은 단어마다 따로 할 수 있습니다. 그래서 GPU의 계산 장치 수천 개가 한꺼번에 일할 수 있게 됐고, RNN의 속도 문제가 풀렸습니다. 문장 맨 끝의 단어도 맨 앞 단어와 곧바로 이어지기 때문에 기억이 여러 단계를 거치며 흐려지는 문제도 함께 없어졌습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/01-attention.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/01-attention.html" target="_blank">▶ 전체화면</a></p>
한꺼번에 보는 방식에도 대가가 있었습니다. 먼저 순서를 알 수 없게 됐습니다. 모든 단어를 동시에 보면 어느 단어가 앞이고 어느 단어가 뒤인지 구분할 길이 없습니다. 그래서 단어마다 위치 표시를 따로 붙여 주는데, 요즘 모델은 단어가 놓인 자리만큼 벡터를 조금씩 회전시켜 순서를 새겨 넣습니다. 이렇게 만든 층을 수십 개 쌓은 것이 지금 우리가 쓰는 LLM의 몸통입니다. 더 무거운 대가는 비용입니다. 모든 단어가 모든 단어를 보기 때문에 단어가 두 배가 되면 비교할 쌍은 네 배가 됩니다. 길이의 제곱으로 늘어나는 이 비용은 뒤에서 다시 나옵니다.

이 시기에 막혀 있던 곳은 계산이었습니다. 좋은 GPU가 있어도 모델이 그 계산력을 쓰지 못하는 것이 문제였고, 트랜스포머는 모델의 구조를 GPU가 일하는 방식에 맞춰 그 문제를 풀었습니다.

## KV 캐시

원래 트랜스포머는 번역을 위한 모델이어서 원문을 읽는 부분과 번역문을 쓰는 부분으로 나뉘어 있었습니다. GPT 계열은 이 가운데 쓰는 부분만 남겼습니다. 이 모델이 하는 일은 지금까지의 글을 보고 다음 토큰 하나를 맞히는 것 하나뿐입니다. 글을 넣으면 다음 토큰이 하나 나오고, 그 토큰을 글 뒤에 붙여 다시 넣으면 그다음 토큰이 나옵니다. 이렇게 한 토큰씩 늘려 가는 방식을 자기회귀 생성이라고 부릅니다. 글을 쓰는 동안에는 아직 쓰지 않은 뒷부분을 미리 볼 수 없어야 하므로, 각 토큰은 자기보다 앞에 있는 토큰만 보도록 가려 둡니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/02-autoregressive.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/02-autoregressive.html" target="_blank">▶ 전체화면</a></p>
문제는 이 방식을 그대로 돌리면 같은 계산을 계속 되풀이한다는 점입니다. 새 토큰 하나를 만들려면 앞에 있는 모든 토큰의 K와 V가 필요한데, 토큰을 만들 때마다 이것을 처음부터 다시 계산합니다. 열 번째 토큰을 만들 때는 앞의 아홉 개를, 백 번째 토큰을 만들 때는 아흔아홉 개를 다시 계산합니다. 답이 길어질수록 이미 한 계산을 반복하는 데 드는 시간이 불어납니다.

KV 캐시는 이 낭비를 없앴습니다. 각 토큰은 자기보다 앞만 보기 때문에, 앞 토큰의 K와 V는 뒤에 어떤 토큰이 오든 바뀌지 않습니다. 바뀌지 않는 값이라면 한 번 계산해서 메모리에 적어 두면 됩니다. 새 토큰은 자기 K와 V만 새로 계산해 캐시 끝에 붙이고, 앞 토큰들의 값은 캐시에서 꺼내 쓰기만 합니다. 토큰마다 되풀이하던 계산이 사라지면서 생성 속도는 몇 배 빨라졌습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/03-kv-cache.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/03-kv-cache.html" target="_blank">▶ 전체화면</a></p>
그런데 이 캐시는 생각보다 큽니다. K와 V는 모델의 층마다, 층 안의 헤드마다, 그리고 토큰마다 따로 있기 때문입니다. 라마 3 70B 모델의 공개된 설정값으로 계산해 보면 토큰 하나가 차지하는 캐시가 320킬로바이트입니다. 대화가 12만 8천 토큰까지 길어지면 한 사람 몫의 캐시만 40기가바이트가 됩니다. 서비스에서는 여러 사람이 동시에 모델을 쓰니, 이 캐시가 사람 수만큼 따로 필요합니다.

이 숫자가 어디서 나오는지 풀어 보면 캐시가 왜 큰지 알 수 있습니다. 라마 3 70B에는 층이 80개 있고, 층마다 K와 V를 8세트씩 저장합니다. 한 세트의 K와 V는 각각 숫자 128개로 이루어져 있고, 숫자 하나는 16비트, 곧 2바이트를 차지합니다. 이것을 모두 곱한 값이 토큰 하나의 몫입니다. 토큰 하나는 글자 몇 개에 지나지 않지만, 모델이 그 토큰을 기억해 두는 데는 층 수와 헤드 수가 곱해진 만큼의 자리가 듭니다. 그리고 이 자리는 대화가 끝날 때까지 비울 수 없습니다.

KV 캐시는 계산 문제를 메모리 문제로 바꾼 기술입니다. 저는 LLM 추론의 지난 10년에서 가장 중요한 전환점이 여기라고 생각합니다. 이 기술이 없으면 지금 같은 속도로 답을 받을 수 없으니 되돌릴 수도 없습니다. 이후에 나온 기술을 볼 때는 이 캐시를 어떻게 다루는지를 먼저 보면 이해가 쉽습니다.

## 프리필과 디코드, 그리고 HBM

KV 캐시를 쓰게 되면 답 하나를 만드는 일이 성격이 다른 두 단계로 나뉩니다. 첫 단계는 프리필입니다. 사용자의 질문 전체를 한 번에 넣어 캐시를 채우는 단계입니다. 토큰 수천 개를 동시에 처리하기 때문에 GPU의 계산 장치가 전부 바쁘게 돌아갑니다. 이 단계에서 무거운 것은 계산입니다. 앞에서 본 길이의 제곱만큼의 비교가 한꺼번에 몰리기 때문입니다. 플래시어텐션은 이 부담을 덜기 위해 나온 방법으로, 커다란 비교표를 작은 조각으로 잘라 조각마다 칩 안에서 계산을 끝냅니다.

두 번째 단계는 디코드입니다. 답을 한 토큰씩 써 내려가는 단계입니다. 여기서는 사정이 완전히 달라집니다. 토큰 하나를 만들려면 모델의 가중치 전체와 KV 캐시 전체를 메모리에서 읽어 와야 합니다. 정작 계산할 양은 토큰 하나 몫이라 금방 끝나는데, 그 계산에 쓸 데이터를 메모리에서 읽어 오는 데 시간이 대부분 들어갑니다. 읽어 오는 동안 GPU의 계산 장치는 대부분 기다립니다.

두 단계의 차이는 사용자가 겪는 시간에서도 드러납니다. 질문을 보내고 첫 글자가 나올 때까지 기다리는 시간은 주로 프리필이 정하고, 그 뒤로 글이 흘러나오는 속도는 디코드가 정합니다. 긴 답을 받을 때 걸리는 시간은 대부분 디코드에서 나옵니다. 답이 천 토큰이면 가중치와 캐시를 읽어 오는 일을 천 번 되풀이해야 하기 때문입니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/04-prefill-decode.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/04-prefill-decode.html" target="_blank">▶ 전체화면</a></p>
그래서 답이 흘러나오는 속도는 GPU의 계산력보다 메모리에서 데이터를 얼마나 빨리 퍼 올 수 있느냐로 정해집니다. 계산 장치가 아무리 빨라도 읽을 데이터가 도착하지 않으면 할 일이 없습니다. 디코드를 빠르게 하려면 메모리와 GPU 사이의 통로를 넓혀야 하고, 그렇게 만든 것이 HBM, 곧 고대역폭 메모리입니다. 메모리 칩을 여러 층으로 쌓아 GPU 바로 옆에 붙여서 한 번에 오가는 데이터의 양을 늘렸습니다.

HBM이 얼마나 필요한지는 곱셈으로 정해집니다. 모델이 클수록 가중치가 커지고, 대화가 길수록 캐시가 커지고, 사용자가 많을수록 그 캐시가 여러 벌 필요합니다. 모델 크기와 대화 길이와 사람 수가 서로 곱해지는 구조여서, 셋이 함께 커지는 동안 필요한 HBM은 곱절로 늘었습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/05-memory-wall.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/05-memory-wall.html" target="_blank">▶ 전체화면</a></p>
그 결과가 2026년 말의 공급 상황입니다. 11월 초 연합뉴스 보도에 따르면 삼성전자는 내년 HBM 물량이 이미 다 팔렸다고 했고, SK하이닉스는 2029년까지 D램과 HBM 물량이 사실상 완판이라고 밝혔습니다. 고객이 요청한 HBM은 공급할 수 있는 양의 두 배를 넘었습니다. 내년 HBM 평균 판매 가격이 두 배 넘게 오를 것이라는 전망이 나왔고, 서버용 D램도 공급이 모자라 가격이 크게 올랐으며 일부 제조사는 2028년 생산분까지 예약이 찼다는 보도가 이어졌습니다. 다만 범용 D램은 가격 상승폭이 줄어들 것이라는 전망이 나와 있습니다. 메모리 전체가 똑같이 모자란 것으로 보기는 어렵고, 부족이 가장 심한 곳은 HBM입니다.

이 보도들은 메모리가 AI 반도체에서 차지하는 자리가 달라졌다는 것을 보여 준다고 생각합니다. 예전의 메모리는 GPU 옆에서 데이터를 담아 두는 부품이었고, 성능을 이야기할 때는 GPU의 계산력이 먼저 나왔습니다. 지금은 답이 나오는 속도와 동시에 받을 수 있는 사용자 수를 메모리가 정합니다. 몇 해 뒤 물량까지 미리 팔린다는 것은 이 부품이 모자라면 GPU를 아무리 들여와도 서비스를 늘릴 수 없다는 사실을 업계가 알고 있다는 뜻입니다.

메모리를 더 사는 것으로 문제를 풀기 어렵게 됐으니 엔지니어들의 목표는 하나로 모였습니다. 같은 메모리로 더 많이 처리하는 것입니다. 지금부터 살펴볼 기술은 모두 이 목표에서 출발합니다.

## 낭비를 줄이는 서빙

가장 먼저 손을 댄 곳은 낭비였습니다. 예전의 서빙 방식에서는 답이 얼마나 길어질지 미리 알 수 없어서, 요청마다 최대 길이만큼의 캐시 자리를 미리 잡아 뒀습니다. 그런데 대부분의 답은 최대 길이에 한참 못 미쳐 끝납니다. 비싼 메모리의 상당 부분이 쓰이지 않는 예약 자리로 묶여 있었던 것입니다.

vLLM의 페이지드어텐션은 캐시를 작은 블록으로 잘라서, 실제로 필요해질 때마다 메모리의 빈 곳에 하나씩 끼워 넣습니다. 한 요청의 캐시가 메모리 여기저기에 흩어져 있어도 어느 블록이 누구 것인지만 적어 두면 됩니다. 운영체제가 메모리를 페이지 단위로 나눠 관리하는 것과 같은 방식입니다. 이 방식을 제안한 논문은 낭비가 거의 사라지면서 같은 GPU에서 처리량이 2배에서 4배 늘었다고 밝혔습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/06-serving.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/06-serving.html" target="_blank">▶ 전체화면</a></p>
같은 생각에서 나온 방법이 몇 가지 더 있습니다. 첫째는 끝난 요청의 자리를 바로 채우는 것입니다. 여러 요청을 한 묶음으로 처리할 때 예전에는 묶음 안의 요청이 모두 끝날 때까지 기다렸다가 다음 묶음을 시작했습니다. 짧은 답이 먼저 끝나도 긴 답이 끝날 때까지 그 자리가 비어 있었던 것입니다. 지금은 요청 하나가 끝나면 기다리던 다음 요청을 그 자리에 곧바로 넣어 GPU가 쉬는 틈을 없앱니다.

둘째는 같은 앞부분을 한 번만 저장하는 것입니다. 서비스로 들어오는 요청은 같은 시스템 지시문으로 시작하는 경우가 많습니다. 앞 토큰의 K와 V는 뒤에 무엇이 오든 바뀌지 않으므로, 앞부분이 같은 요청들은 그 부분의 캐시도 같습니다. 그래서 이 캐시를 한 번만 저장해 두고 여러 요청이 함께 씁니다. 메모리도 아끼고 그 부분의 프리필 계산도 건너뜁니다.

셋째는 프리필과 디코드를 떼어 놓는 것입니다. 앞에서 본 대로 프리필은 계산이 무겁고 디코드는 메모리 읽기가 무겁습니다. 성격이 다른 두 일을 한 GPU에 섞어 두면 긴 질문 하나의 프리필이 돌아가는 동안 다른 사람들의 답이 멈칫하게 됩니다. 그래서 둘을 아예 다른 GPU에 맡겨 서로 방해하지 않게 하는 방식이 나왔습니다.

서빙 기술이 줄인 것은 낭비입니다. 메모리가 헛되이 묶이는 일은 크게 줄었지만 한 사람 몫의 캐시 자체가 크다는 사실은 달라지지 않았습니다. 낭비를 다 걷어 내고 나면 남는 것은 꼭 필요한 캐시이고, 그것을 줄이려면 모델의 구조를 바꿔야 합니다. 다음으로 손댈 곳은 캐시의 크기였습니다.

## GQA와 MLA, 양자화와 MoE

어텐션에는 헤드가 여러 개 있습니다. 헤드는 저마다 다른 관점으로 문장을 살펴보는 장치이고, 원래 구조에서는 헤드마다 자기 K와 V를 따로 가졌습니다. 캐시가 헤드 수만큼 쌓이는 까닭이 여기에 있습니다. 2019년에 나온 MQA는 모든 헤드가 K와 V 한 세트를 함께 쓰도록 했습니다. 캐시는 헤드 수만큼 줄었지만 모델의 품질이 떨어졌습니다. 2023년의 GQA는 그 중간을 택했습니다. 헤드를 몇 개의 묶음으로 나누고, 같은 묶음에 속한 헤드끼리만 K와 V를 함께 씁니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/07-mqa-gqa.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/07-mqa-gqa.html" target="_blank">▶ 전체화면</a></p>
지금 널리 쓰이는 모델은 이미 이 방식을 씁니다. 라마 3 70B는 헤드 64개가 K와 V 8세트를 나눠 씁니다. 앞에서 계산한 토큰당 320킬로바이트는 이렇게 줄이고 난 뒤의 크기입니다. 여기서 더 줄이려고 묶음을 키우면 품질이 버티지 못합니다. 나눠 쓰는 방법만으로는 한계가 있었습니다.

품질이 떨어지는 까닭은 헤드가 하는 일을 생각하면 짐작할 수 있습니다. 헤드를 여럿 두는 것은 문장을 서로 다른 관점에서 보기 위해서인데, K와 V를 함께 쓰는 헤드가 많아질수록 헤드들이 볼 수 있는 내용이 같아집니다. 캐시를 줄이려고 공유를 늘리면 헤드를 여럿 둔 의미가 그만큼 줄어드는 셈입니다.

2024년 딥시크는 다른 길을 찾았습니다. K와 V를 헤드끼리 나눠 쓰게 하는 대신, 작게 접어서 저장하는 방법입니다. MLA라고 부르는 이 구조는 K와 V를 그대로 캐시에 넣지 않고 작은 압축 벡터 하나로 줄여서 넣습니다. 쓸 때가 되면 그 압축 벡터를 다시 펼쳐 헤드마다 필요한 K와 V를 만들어 냅니다. 캐시에 남는 것은 작은 벡터 하나뿐이어서, 헤드가 K와 V를 함께 쓰지 않아도 캐시가 크게 줄어듭니다. 딥시크는 이 구조를 쓴 딥시크-V2가 자사의 이전 67B 모델과 비교해 KV 캐시를 93.3% 줄였고 최대 생성 처리량은 5.76배가 됐다고 밝혔습니다.

접어서 저장하는 방식에는 대가가 있습니다. 쓸 때마다 압축 벡터를 다시 펼치는 계산을 해야 합니다. 그런데 앞에서 본 대로 디코드에서 시간을 잡아먹는 것은 메모리에서 읽어 오는 일이고, GPU의 계산 장치는 그동안 기다리고 있습니다. 남는 계산을 조금 더 쓰고 모자란 메모리를 아끼는 것이니 이 교환은 이득입니다. 캐시가 작아지면 읽어 올 양도 줄어들기 때문에 메모리 용량뿐 아니라 속도에서도 효과가 납니다. 처리량이 함께 늘어난 데에는 이 점도 작용했다고 봅니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/08-mla.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/08-mla.html" target="_blank">▶ 전체화면</a></p>
메모리를 차지하는 것은 캐시만이 아닙니다. 모델의 가중치도 통째로 메모리에 올라가 있어야 합니다. 가중치를 줄이는 방법으로는 먼저 양자화가 있습니다. 가중치의 숫자 하나를 16비트로 적던 것을 8비트나 4비트로 적는 방법입니다. 같은 메모리에 두 배, 네 배를 담을 수 있고, 읽어 올 양이 줄어드니 디코드도 그만큼 빨라집니다. 하지만 비트를 줄이면 숫자 하나가 나타낼 수 있는 값의 가짓수가 줄어듭니다. 4비트로는 열여섯 가지 값만 적을 수 있습니다. 원래의 값을 가장 가까운 값으로 옮겨 적는 과정에서 오차가 생기고, 지나치게 줄이면 그 오차가 쌓여 정확도가 떨어집니다. 또 하나는 전문가 혼합, MoE입니다. 큰 모델 안에 작은 전문가를 여럿 두고, 토큰마다 그 가운데 몇만 불러서 계산합니다. 딥시크-V3는 전체 6,710억 개의 파라미터 가운데 토큰 하나에 370억 개만 계산합니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/09-quant-moe.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/09-quant-moe.html" target="_blank">▶ 전체화면</a></p>
MoE에서 눈여겨볼 점은 줄어든 것이 계산이고 메모리는 그대로라는 사실입니다. 다음 토큰에 어느 전문가가 불릴지 미리 알 수 없어서 전문가 전부가 메모리에서 대기해야 합니다. 가중치가 차지하는 메모리 문제는 이렇게 남았고, 글 뒤쪽의 루프 트랜스포머에서 다시 다룹니다.

이 절의 기술들을 거치면서 캐시는 많이 작아졌습니다. 그래도 풀리지 않은 것이 둘 있습니다. 아무리 작게 접어도 캐시는 토큰마다 하나씩 쌓여서 대화 길이에 비례해 자랍니다. 그리고 디코드는 여전히 가중치를 한 번 읽을 때 토큰 하나만 만듭니다. 먼저 풀린 것은 뒤쪽입니다.

## 예측 디코딩과 MTP

디코드에서 큰 모델은 가중치를 한 번 읽어 오는 데 시간을 대부분 씁니다. 그런데 한 번 읽어 온 다음에는 토큰 하나를 확인하든 다섯 개를 확인하든 걸리는 시간이 거의 같습니다. 읽기가 시간을 정하고 계산은 남아돌기 때문입니다. 이 남는 계산을 쓰는 방법이 예측 디코딩입니다.

토큰 여러 개를 확인하는 시간이 하나를 확인하는 시간과 비슷한 것은 프리필에서 본 것과 같은 이치입니다. 이미 써 놓은 토큰들은 순서대로 하나씩 처리할 필요 없이 한꺼번에 넣어 동시에 계산할 수 있습니다. 새로 쓰는 일은 한 번에 하나씩만 되지만, 써 놓은 것이 맞는지 확인하는 일은 여러 개를 한 번에 할 수 있습니다.

작고 빠른 모델이 다음에 올 토큰 몇 개를 먼저 써 봅니다. 큰 모델은 그 초안을 한 번에 받아 앞에서부터 확인합니다. 자기가 썼을 토큰과 같은 데까지는 그대로 받아들이고, 처음으로 어긋난 자리에서 자기 답으로 고친 뒤 그 뒤의 초안은 버립니다. 초안이 넷 맞았다면 큰 모델이 가중치를 한 번 읽는 시간에 토큰 다섯 개가 확정됩니다. 틀린 초안은 받아들이지 않기 때문에 결과는 큰 모델이 혼자 쓴 글과 같고, 달라지는 것은 속도뿐입니다. 구글 연구진은 이 방법으로 2배에서 3배, 딥마인드는 700억 파라미터 모델에서 2배에서 2.5배 빨라졌다고 밝혔습니다. 작은 모델이 큰 모델의 답을 잘 맞힐수록 받아들여지는 토큰이 늘어 더 빨라집니다. 이 기법은 지난 컬럼 『눈치 빠른 조수』에서 따로 다룬 적이 있습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/10-speculative.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/10-speculative.html" target="_blank">▶ 전체화면</a></p>
이 방법의 대가도 메모리입니다. 초안을 쓰는 작은 모델을 따로 만들어야 하고, 그 모델도 메모리에 따로 올려야 합니다. 멀티 토큰 예측, MTP는 그 작은 모델을 큰 모델 안으로 집어넣은 방법입니다. 모델의 끝에 작은 출력부를 하나 더 달아서, 다음 토큰과 그다음 토큰을 함께 맞히도록 학습시킵니다. 이 출력부는 모델 몸통이 이미 해 둔 계산을 그대로 받아 쓰기 때문에 추가로 드는 메모리가 거의 없습니다. 추론할 때는 이 출력부가 내놓은 두 번째 토큰이 곧 초안이 됩니다.

MTP는 원래 학습을 위한 장치였습니다. 다음 토큰 하나만 맞히게 하는 것보다 그다음 토큰까지 함께 맞히게 하면 모델이 한 번의 학습에서 더 많은 것을 배운다는 생각에서 나왔습니다. 그렇게 학습에 쓰려고 달아 둔 출력부를 추론에서 초안을 쓰는 데 다시 쓴 것입니다. 따로 작은 모델을 만들어 큰 모델의 답을 흉내 내게 가르칠 필요가 없고, 큰 모델과 같은 몸통에서 나온 예측이어서 잘 맞습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/11-mtp.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/11-mtp.html" target="_blank">▶ 전체화면</a></p>
딥시크는 딥시크-V3에서 이 두 번째 토큰이 85%에서 90%의 비율로 받아들여졌고, 그 덕에 초당 생성하는 토큰 수가 1.8배가 됐다고 밝혔습니다. 메모리를 더 쓰지 않고 디코드를 빠르게 한 것입니다. 이것으로 디코드 속도 쪽은 한 고비를 넘었습니다. 남은 것은 처음부터 있던 문제, 곧 대화가 길어질수록 KV 캐시가 계속 자란다는 문제입니다.

이 문제는 모델을 쓰는 방식이 바뀌면서 더 무거워졌습니다. 질문 하나에 답 하나를 받던 때에는 문맥이 짧았지만, 지금은 긴 문서나 코드 전체를 넣고 일을 시키거나 대화를 오래 이어 가는 일이 흔합니다. 앞에서 계산한 대로 문맥이 12만 8천 토큰이면 캐시만 수십 기가바이트이고, 토큰 하나를 만들 때마다 그 캐시를 읽어 와야 합니다. 문맥이 길어지는 쪽으로 쓰임이 옮겨 갈수록 길이에 비례하는 캐시는 용량과 속도 양쪽에서 부담이 됩니다.

## 선형 어텐션

캐시가 길이에 비례해 자라는 까닭은 모든 토큰의 K와 V를 하나도 버리지 않고 들고 다니기 때문입니다. 선형 어텐션은 이것을 바꿨습니다. 토큰마다 K와 V를 따로 보관하는 대신 크기가 정해진 요약 하나를 두고, 새 토큰이 올 때마다 그 토큰의 K와 V를 곱한 값을 요약에 더합니다. 답을 만들 때는 Q가 토큰 전체를 살펴보지 않고 이 요약 하나만 읽습니다. 요약의 크기가 고정이어서 대화가 아무리 길어져도 메모리가 늘지 않습니다. 비교 비용도 길이의 제곱에서 길이에 비례하는 수준으로 내려갑니다. 2020년 이 방식을 제안한 논문은 아주 긴 시퀀스의 자기회귀 예측에서 최대 4,000배 빨랐다고 밝혔습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/12-linear-attn.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/12-linear-attn.html" target="_blank">▶ 전체화면</a></p>
크기가 정해진 기억 하나를 계속 고쳐 쓴다는 점에서 이 구조는 맨 처음의 RNN과 닮았습니다. 그래서 RNN의 문제도 함께 돌아왔습니다. 요약에 계속 더하기만 하면 같은 자리에 여러 내용이 겹쳐 쓰입니다. 토큰이 쌓일수록 요약이 뭉개져서, 정확히 무엇을 적어 뒀는지 꺼내기 어려워집니다. 메모리 문제를 풀자 기억이 흐려지는 문제가 다시 나타난 것입니다.

## DeltaNet

겹쳐 쓰여 뭉개지는 요약을 되살린 것이 DeltaNet 계열의 구조입니다. 해결책은 더하기 전에 요약에 이미 무엇이 적혀 있는지 먼저 확인하는 것입니다. 요약에 K를 넣어 지금 적혀 있는 값을 읽고, 새로 적으려는 V와 다른 만큼만 고쳐 적습니다. 이것을 델타 규칙이라고 부릅니다. 이미 맞게 적혀 있는 곳은 거의 건드리지 않고 틀린 곳만 고치기 때문에 내용이 겹쳐 뭉개지는 일이 줄어듭니다. 2021년에 제안된 이 생각은 2024년에 GPU에서 여러 토큰을 한꺼번에 처리하는 방법이 나오면서 실제로 쓸 수 있게 됐습니다. 여기에 오래된 내용을 빠르게 지우는 게이트를 붙인 것이 Gated DeltaNet이고, 2025년 키미 리니어의 KDA는 그 게이트를 더 잘게 나눠 조절합니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/13-delta.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/13-delta.html" target="_blank">▶ 전체화면</a></p>
그래도 고정된 요약만으로는 아주 정확한 기억이 필요한 경우에 모자랄 수 있습니다. 그래서 실제 모델은 두 방식을 섞습니다. 층 네 개 가운데 세 개는 델타 방식의 요약을 쓰고, 나머지 하나는 모든 토큰을 살펴보는 원래의 어텐션을 씁니다. 키미 리니어와 큐웬3-넥스트가 모두 이 3대 1 배치를 택했습니다. 키미 리니어 논문은 이 구조로 KV 캐시를 최대 75% 줄였고, 100만 토큰 문맥에서 디코딩이 최대 6배 빨라졌다고 밝혔습니다.

이 배치에서 KV 캐시가 필요한 곳은 원래의 어텐션을 쓰는 층뿐입니다. 층의 4분의 3이 고정된 요약으로 바뀌었으니 길이에 비례해 자라는 캐시도 그만큼 줄어듭니다. 캐시를 완전히 없애지는 않고, 정확한 기억이 필요한 만큼만 남겨 둔 구조입니다. 6배라는 수치는 100만 토큰이라는 아주 긴 문맥에서 나온 최댓값이라는 점도 함께 봐야 합니다. 문맥이 길수록 캐시를 읽는 부담이 커지므로, 이 구조의 이점도 문맥이 길 때 크게 나타납니다.

여기까지 오면 캐시 문제는 상당 부분 잡힙니다. 그러고 나면 앞에서 미뤄 둔 가중치 문제가 다시 앞으로 나옵니다.

## 루프 트랜스포머

모델을 더 똑똑하게 만들고 싶을 때 지금까지의 답은 층을 더 쌓는 것이었습니다. 층이 많을수록 모델은 입력을 여러 단계에 걸쳐 깊이 처리할 수 있습니다. 하지만 층을 쌓으면 그만큼 가중치가 늘고, 가중치는 전부 메모리에 올라가 있어야 합니다. 메모리가 가장 귀한 자원이 된 상황에서 쓰기 어려운 방법입니다.

루프 트랜스포머는 층을 새로 쌓지 않고 이미 있는 층 묶음을 한 번 더 통과시킵니다. 이 생각은 2018년의 유니버설 트랜스포머까지 거슬러 올라갑니다. 2026년 11월 Z.ai가 공개한 GLM-5.4는 이미 학습된 모델의 가운데 28개 층을 두 번 돌도록 이어서 학습한 모델입니다. Z.ai의 설명으로는 첫 번째 바퀴에서 전체 맥락을 잡고, 두 번째 바퀴에서 게이트를 열어 결과를 다듬습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/14-loop.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/14-loop.html" target="_blank">▶ 전체화면</a></p>
이 모델에서 제가 눈여겨본 부분은 KV 캐시를 다루는 방식입니다. 같은 층을 두 번 돌면 바퀴마다 캐시가 따로 필요해 캐시가 두 배가 됩니다. 가중치를 아끼려다 캐시에서 그만큼을 내주면 얻는 것이 없습니다. GLM-5.4는 두 번째 바퀴가 첫 번째 바퀴의 캐시를 함께 쓰게 하고, 가장 최근의 토큰 몇 개만 두 번째 바퀴 몫으로 따로 저장합니다. 구조를 바꾸는 단계에서부터 메모리를 먼저 따져 설계한 것입니다.

물론 공짜는 아닙니다. 같은 층을 두 번 지나가는 만큼 토큰 하나를 만드는 데 드는 일은 늘어납니다. 층을 더 쌓는 방식이 메모리를 내주고 깊이를 얻었다면, 루프는 시간을 내주고 깊이를 얻는 선택이라고 봅니다. 메모리가 가장 구하기 어려운 자원이 된 지금은 그쪽이 더 받아들이기 쉬운 값입니다.

Z.ai는 같은 크기의 30B 실험에서 수학 문제 점수가 19.2에서 30.4로 올랐다고 공개했습니다. 가중치 메모리를 그대로 둔 채 처리의 깊이만 늘린 결과입니다. 다만 이 점수는 30B 실험에서 나온 것이고, 750B 본 모델의 점수는 아직 공개되지 않았습니다. 큰 모델에서도 같은 효과가 나는지는 확인되지 않은 상태입니다.

## 아직 모자란 실

처음부터 다시 이어 보면 흐름은 이렇습니다. 한 줄로 읽던 RNN은 느리고 잘 잊었습니다. 트랜스포머는 한꺼번에 보는 방식으로 그 문제를 풀었지만 글을 쓸 때마다 같은 계산을 되풀이했습니다. KV 캐시가 그 반복을 없앴고, 그 대가로 메모리를 요구했습니다. 디코드 속도가 메모리 읽기에 묶여 있다는 것이 드러나자 HBM 수요가 크게 늘었습니다. 그 뒤로는 캐시를 블록으로 잘라 빈틈을 메우고, 헤드끼리 나눠 쓰고, 접어서 저장하고, 비트 수를 줄이고, 초안을 미리 써서 확인하고, 고정된 요약으로 바꾸고, 같은 층을 다시 돌리는 기술이 이어졌습니다.

<div class="anim" style="position:relative;width:100%;aspect-ratio:16/9;margin:1.2em 0;border-radius:12px;overflow:hidden;background:#0b0f17"><iframe src="/assets/anim/llm-evolution/scenes/15-recap.html?ui=0" title="애니메이션" loading="lazy" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
<p style="text-align:right;font-size:0.85em;margin-top:-0.6em"><a href="/assets/anim/llm-evolution/scenes/15-recap.html" target="_blank">▶ 전체화면</a></p>
방법은 저마다 다르지만 이 기술들이 답하려던 질문은 같습니다. 같은 메모리로 어떻게 더 많이, 더 빨리 처리할 것인가입니다. 그래서 저는 새 모델이나 새 추론 기술이 발표되면 성능 점수와 함께 메모리를 봅니다. KV 캐시가 토큰마다 얼마나 쌓이는지, 가중치를 얼마나 메모리에 올려야 하는지, 가중치를 한 번 읽을 때 토큰이 몇 개 나오는지를 보면 그 기술이 이 흐름의 어디에 놓이는지 알 수 있습니다.

이 과정에서 문제가 완전히 사라진 적은 없었습니다. RNN의 망각은 트랜스포머가 풀었지만 선형 어텐션에서 다시 나타났고, DeltaNet이 그것을 다시 풀었습니다. KV 캐시가 만든 메모리 부담은 여러 차례 줄었지만 지금도 남아 있고, 가중치가 차지하는 메모리는 이제 막 손을 대기 시작한 단계입니다. HBM 공급이 몇 해 안에 넉넉해질 것이라는 근거도 지금으로서는 보이지 않습니다. 그래서 다음에 나올 추론 기술도 메모리를 얼마나 덜 쓰게 하느냐로 평가받을 가능성이 높다고 생각합니다.

존 케이의 플라잉 셔틀은 천을 짜는 일을 빠르게 했고, 그 때문에 실이 모자라게 됐습니다. 실이 모자랐던 것은 베틀이 잘못돼서가 아니었습니다. 베틀이 빨라졌기 때문에 다음에 풀어야 할 곳이 드러난 것입니다. LLM 추론에서도 트랜스포머와 KV 캐시가 계산을 빠르게 한 덕분에 메모리라는 다음 자리가 드러났고, 그 뒤의 발명은 그 자리를 따라가고 있습니다. 지금 LLM의 베틀에서 모자란 실은 메모리입니다.

## 참고 자료

1. [Vaswani et al. 2017, Attention Is All You Need](https://arxiv.org/abs/1706.03762)
2. [Shazeer 2019, Fast Transformer Decoding: One Write-Head is All You Need (MQA)](https://arxiv.org/abs/1911.02150)
3. [Ainslie et al. 2023, GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](https://arxiv.org/abs/2305.13245)
4. [Llama 3 70B 설정 파일](https://huggingface.co/NousResearch/Meta-Llama-3-70B/raw/main/config.json) · [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
5. [DeepSeek-V2 (MLA)](https://arxiv.org/abs/2405.04434)
6. [Leviathan et al. 2022, Fast Inference from Transformers via Speculative Decoding](https://arxiv.org/abs/2211.17192) · [Chen et al. 2023, Accelerating Large Language Model Decoding with Speculative Sampling](https://arxiv.org/abs/2302.01318)
7. [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437) · [본문 HTML](https://arxiv.org/html/2412.19437v2)
8. [Schlag et al. 2021, Linear Transformers Are Secretly Fast Weight Programmers](https://arxiv.org/abs/2102.11174) · [Yang et al. 2024, Parallelizing Linear Transformers with the Delta Rule over Sequence Length](https://arxiv.org/abs/2406.06484) · [Gated Delta Networks: Improving Mamba2 with Delta Rule](https://arxiv.org/abs/2412.06464)
9. [Qwen3-Next-80B-A3B-Instruct 모델 카드](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct)
10. [Katharopoulos et al. 2020, Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention](https://arxiv.org/abs/2006.16236)
11. [vLLM PagedAttention](https://arxiv.org/abs/2309.06180) · [SGLang](https://arxiv.org/abs/2312.07104) · [DistServe](https://arxiv.org/abs/2401.09670) · [Splitwise](https://arxiv.org/abs/2311.18677)
12. [Dehghani et al. 2018, Universal Transformers](https://arxiv.org/abs/1807.03819)
13. [메모리 호황 속 HBM4 경쟁 새 국면…삼성 추격·SK하이닉스 수성 (연합뉴스, 2026-11-01)](https://www.yna.co.kr/view/AKR20261030165200003)
14. [내년 몸값 2배 넘게 뛴다...빅테크 참전에 요동치는 HBM 패권 (조선일보, 2026-11-24)](https://www.chosun.com/economy/tech_it/2026/11/24/YA6W5U6NHJAK5JRPGEQKF55NBE/) · [D램 상승세 꺾여도 HBM은 간다…내년 메모리 시장 양극화 전망 (글로벌이코노믹, 2026-11-26)](https://www.g-enews.com/article/Industry/2026/11/20261126100732526027fa31d75c_1)
15. [반도체 수요 지속?…D램은 공급부족, 낸드는 공급확대 (한겨레)](https://www.hani.co.kr/arti/economy/marketing/1289511.html) · [Memory Makers Reportedly Plan New Price Hikes While AI Demand Widens Enterprise-Consumer Divide (TrendForce, 2026-11-12)](https://www.trendforce.com/news/2026/11/12/news-memory-makers-reportedly-plan-new-price-hikes-while-ai-demand-widens-enterprise-consumer-divide/)
16. [Limited Demand Visibility Heighten Risk of DRAM Contract Price Declines in 2028 (TrendForce, 2026-11-27)](https://www.trendforce.com/presscenter/news/20261127-13327.html)
17. [Kimi Linear: An Expressive, Efficient Attention Architecture](https://arxiv.org/abs/2510.26692)
18. [GLM-5.4: Toward Generalized Coding with Our First Loop Transformer (Z.ai, 2026-11-23)](https://z.ai/blog/glm-5.4)
19. 도입의 직조·방적 발명 연대: [Flying shuttle](https://en.wikipedia.org/wiki/Flying_shuttle) · [Spinning jenny](https://en.wikipedia.org/wiki/Spinning_jenny) · [Power loom](https://en.wikipedia.org/wiki/Power_loom) · [Cotton gin](https://en.wikipedia.org/wiki/Cotton_gin) (위키백과)
