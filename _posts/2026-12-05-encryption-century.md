---
layout: post
title: "암호화 100년 — 에니그마에서 양자내성암호까지"
date: 2026-12-05 14:00:00 +0900
author: 정하성
categories: [Blog]
tags: [암호, 암호화, 양자내성암호, PQC, ML-KEM, 격자암호, RSA, 타원곡선, TLS, 하이브리드키교환, 크립토 애자일리티, 애니메이션]
excerpt: "지금 암호 업계가 기대는 것은 절대 깨지지 않는 자물쇠가 아닙니다. 업계는 언젠가 깨질 것을 전제로, 언제든 암호를 바꿔 끼울 수 있게 준비하는 쪽으로 가고 있습니다."
banner_image: "/assets/images/posts/2026-12-05-encryption-century.jpg"
image: "/assets/images/posts/2026-12-05-encryption-century.jpg"
---

![](/assets/images/posts/2026-12-05-encryption-century.jpg)


공기 중으로 퍼지는 전파는 목소리처럼 엿듣는 사람도 똑같이 들을 수 있습니다. 2차대전 독일군이 에니그마라는 기계로 명령을 잠근 것도 그래서였습니다. 그로부터 100년 가까이, 암호는 깨지고 바뀌기를 되풀이해 왔습니다. 에니그마는 수학자들의 손에, DES는 전용 칩을 단 기계에 무너졌고, MD5와 SHA-1은 서로 다른 두 문서에서 같은 지문을 만들어 낸 연구자들에게 무너졌습니다. 그리고 언젠가 양자 컴퓨터에 무너질 줄 알았던 암호가, 지금은 당장 AI에게서 위협을 느끼고 있습니다.

이제부터 하나의 예제로, 시대마다 암호가 어떻게 처리되어 왔는지 설명하겠습니다. 앨리스가 밥에게 `MEET AT NINE` 이라는 한 문장을 보내고, 이브가 그 길을 엿듣는다고 해 보겠습니다. 이 문장이 시대마다 어떻게 잠겼고, 그 자물쇠가 왜 깨졌으며, 그 다음 자물쇠는 무엇을 고쳤는지를 차례로 따라갑니다. 글 사이에 넣은 애니메이션 오른쪽 아래에는 보안 게이지가 있습니다. 위 막대 S는 비밀키, 아래 막대 P는 공개키의 강도이고, 숫자는 공격자가 해 봐야 할 시도 횟수 2ⁿ의 n입니다. 막대가 무너지고 다시 서는 모습을 따라가면 흐름을 잡기 쉽습니다.

결론을 먼저 말하면, 지금 암호 업계가 기대는 것은 절대 깨지지 않는 자물쇠가 아닙니다. 업계는 언젠가 깨질 것을 전제로, 언제든 암호를 바꿔 끼울 수 있게 준비하는 쪽으로 가고 있습니다.

## 에니그마

에니그마는 키를 누르면 전류가 회전자 세 개를 지나 되돌아 나와 다른 글자에 불을 켜는 기계였습니다. 핵심은 키를 누를 때마다 회전자가 한 칸씩 돈다는 점입니다. 그래서 같은 E도 처음엔 L, 다음엔 C가 됩니다. 글자마다 키가 바뀌는 셈입니다. 회전자 I-II-III, 시작 위치 AAA로 `MEETATNINE` 을 치면 `DLCFORRBVC` 가 나옵니다. 받는 쪽은 같은 설정의 기계에 암호문을 치면 원래 글자를 얻었습니다.

설정의 가짓수는 약 1억 6천만 조, 67비트쯤이었습니다. 그런데도 1932년 폴란드의 레예프스키는 기계의 구조와 운영자의 습관을 파고들어 이것을 풀었고, 영국의 봄브가 그 방법을 이어받았습니다. 경우의 수만으로는 안전하지 않았던 것입니다.

<iframe src="/assets/anim/encryption-century/scenes/00-enigma.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
에니그마에는 더 근본적인 약점도 있었습니다. 매일 바뀌는 설정표를 미리 몰래 배달해야 했다는 점입니다. 키를 어떻게 나누느냐는 문제는 이후 수십 년 동안 암호의 중심 과제로 남습니다.

## 비밀키

1949년 섀넌은 암호를 처음으로 수학의 언어로 다뤘습니다. 에니그마의 키는 그날의 설정이었고, 잠글 때와 열 때 같은 설정을 썼습니다. 이렇게 잠그는 키와 여는 키가 같은 방식을 비밀키, 다른 말로 대칭키라고 부릅니다.

섀넌은 메시지만큼 긴 무작위 키를 딱 한 번만 쓰면 암호문에서 아무것도 알아낼 수 없다는 것을 증명했습니다. 원타임패드라고 부르는 방식입니다. `MEETATNINE` 에 열 글자짜리 키 `XMCKLQRUWB` 를 글자마다 더하면 `JQGDLJECJF` 가 됩니다. 이 암호문은 키 없이는 어떤 열 글자 문장이든 될 수 있습니다.

<iframe src="/assets/anim/encryption-century/scenes/01-secret-key.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
문제는 열 글자를 보내려면 열 글자짜리 키를 미리 나눠야 한다는 것입니다. 매번 그럴 수는 없으니, 현실의 암호는 짧은 키로 글자를 충분히 뒤섞어 계산이 너무 오래 걸리게 만드는 쪽으로 갑니다. 완전한 안전 대신 계산상 안전을 택한 것입니다. 대신 약점이 하나 남습니다. 키가 짧으면 전부 하나씩 대입해 볼 수 있습니다.

## DES

1970년대 은행과 정부가 컴퓨터로 통신하기 시작하자 표준 암호가 필요해졌습니다. 미국은 1977년 IBM 설계를 바탕으로 DES를 표준으로 정했습니다. 64비트 블록을 56비트 키로 16번 뒤섞는 방식이고, 키의 경우의 수는 2의 56제곱, 약 7경 2천조 가지입니다. 디피와 헬만은 1975년부터 56비트는 짧다고 경고했습니다.

<iframe src="/assets/anim/encryption-century/scenes/02-des.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
그런데 더 급한 문제가 있었습니다. 사람이 늘면 나눠야 할 키가 폭발합니다. 두 사람마다 하나씩이면 천 명에게는 약 50만 개가 필요하고, 그것을 전부 미리 몰래 건네야 합니다. 만난 적 없는 사람과는 키를 어떻게 나눌 수 있을까요.

## 공개키와 디피–헬만

1976년 디피와 헬만은 발상을 뒤집었습니다. 잠그는 키와 여는 키를 서로 다르게 하면 어떨까. 누구에게나 나눠 주는 공개키와 나만 갖는 개인키, 그래서 비대칭키라고 부릅니다.

디피–헬만은 이 생각으로 키를 나누는 방법을 보여 줬습니다. 앨리스와 밥은 모두가 보는 곳에 공통 재료를 놓고, 각자 자기 비밀 재료를 섞어 상대에게 보냅니다. 받은 것에 자기 비밀을 한 번 더 섞으면 두 사람은 똑같은 결과에 도착합니다. 작은 수로 해 보면 p=23, g=5에서 앨리스의 비밀 6, 밥의 비밀 15로 두 사람 모두 2에 도착합니다.

<iframe src="/assets/anim/encryption-century/scenes/03-diffie-hellman.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
섞기는 쉽지만 섞인 것에서 비밀을 되찾기는 어렵습니다. 이산로그 문제입니다. 엿듣는 이브는 섞인 것만 보니 같은 비밀을 만들 수 없습니다. 처음으로, 만난 적 없는 두 사람이 공개된 길에서 비밀을 나눈 것입니다. 다만 이것만으로는 지금 대화하는 상대가 진짜 밥인지 알 수 없었습니다.

## RSA와 전자서명

1977년 리베스트, 샤미르, 애들먼은 소수 두 개의 곱을 자물쇠로 썼습니다. 두 소수를 곱하기는 순식간이지만, 곱한 결과만 보고 두 소수를 찾기는 엄청나게 어렵습니다. 공개키로 잠근 것은 짝이 되는 개인키로만 열 수 있습니다.

이 구조는 거꾸로도 쓸 수 있습니다. 개인키로 도장을 찍으면 누구나 공개키로 진짜인지 확인할 수 있습니다. 이것이 전자서명입니다. 이제 상대가 진짜 밥인지 확인할 길이 생겼습니다.

<iframe src="/assets/anim/encryption-century/scenes/04-rsa.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
지금 흔히 쓰는 RSA-2048 키의 강도는 약 112비트입니다. 컴퓨터가 빨라질수록 키도 길어져야 했습니다. 2020년에는 829비트 수가 약 2,700 코어·년 만에 쪼개졌습니다. 키는 계속 커지고, 긴 문서 전체에 서명하기는 너무 무거워졌습니다.

## 해시

길고 무거운 문서 전체에 서명하는 대신 짧은 지문에 서명하면 됩니다. 해시는 어떤 길이의 입력이든 고정된 길이의 지문으로 바꿉니다. 한 글자만 바뀌어도 지문은 완전히 달라집니다. SHA-256으로 `MEETATNINE` 은 `66064042…` 로 시작하는 지문이 되고, 마지막 글자만 바꾼 `MEETATNINF` 는 `95661962…` 가 됩니다.

해시에는 조건이 하나 더 있습니다. 같은 지문을 가진 두 문서를 만들기가 어려워야 합니다. 이것이 깨지는 것을 충돌이라고 부릅니다.

<iframe src="/assets/anim/encryption-century/scenes/05-hash.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
1992년에 나온 MD5는 2004년 실제 충돌이 발표되며 은퇴했습니다. SHA-1도 2017년 구글과 CWI가 같은 지문을 가진 서로 다른 두 문서를 실제로 만들어 냈는데, 약 922경 번의 계산이 들었습니다. 그래서 지금은 SHA-2와 SHA-3를 씁니다. 서명은 가벼워졌지만 공개키 자체는 여전히 컸습니다. 128비트 강도를 얻으려면 RSA 키가 3,072비트나 필요합니다.

## 타원곡선

1985년 코블리츠와 밀러는 각자 곡선 위의 점으로 같은 일을 하자고 제안했습니다. 곡선 위의 한 점을 n번 더하기는 쉽지만, 결과 점만 보고 n을 찾기는 어렵습니다. 디피–헬만을 이 곡선 위에서 하면 ECDH가 됩니다.

2006년 번스타인의 Curve25519는 256비트(32바이트)라는 작은 공개키로도 128비트급 보안 성능을 낼 수 있습니다. 같은 성능을 RSA로 내려면 키가 3,072비트(384바이트)로, 열 배가 넘습니다. 작은 키는 휴대폰과 작은 기기에서 특히 반가운 일이었습니다.

<iframe src="/assets/anim/encryption-century/scenes/06-ecc-ecdh.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
공개키 쪽은 이렇게 가볍게 정리됐습니다. 그런데 그 사이, 오래된 비밀키 DES가 무너지고 있었습니다.

## DES에서 AES로

1998년 EFF는 25만 달러로 전용 칩 1,856개짜리 기계를 만들어 DES 키를 며칠 만에 찾았습니다. 이듬해에는 PC 약 10만 대와 힘을 합쳐 22시간 15분으로 줄였습니다. 1975년의 경고가 현실이 된 것입니다.

미국은 이번에는 공개 공모를 열었습니다. 15개 후보와 다섯 개의 결선을 거쳐 벨기에 연구자들의 Rijndael이 뽑혔고, 2001년 AES는 128, 192, 256비트 키로 표준이 됐습니다.

<iframe src="/assets/anim/encryption-century/scenes/07-des-to-aes.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
비밀키는 이렇게 길이를 늘리면 해결됩니다. 128비트만 돼도 세상의 모든 컴퓨터로 전부 대입해 볼 수 없습니다. 이 대비, 곧 비밀키는 길이로 버티고 공개키는 수학에 기댄다는 차이는 뒤에서 결정적인 의미를 갖게 됩니다.

## TLS 1.3

이렇게 모인 부품은 지금도 매일 수백 번씩 함께 움직입니다. 브라우저 주소창의 자물쇠 하나 뒤에서, 먼저 ECDH로 두 컴퓨터가 공통 비밀을 만듭니다. 서버는 인증서의 서명으로 자기가 진짜임을 보여 줍니다. 주고받은 내용 전체를 해시로 묶어 중간에 바뀌지 않았는지 확인하고, 본문은 AES 같은 비밀키 암호로 잠급니다. 2018년 TLS 1.3은 이 과정을 한 번의 왕복으로 줄였습니다. 앨리스의 `MEET AT NINE` 도 이제 이 길을 따라 밥에게 갑니다.

<iframe src="/assets/anim/encryption-century/scenes/08-tls13.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
그런데 여기 쓰인 공개키 부품은 모두 두 가지 문제에 기댑니다. 인수분해, 그리고 이산로그입니다.

## 쇼어 알고리즘

1994년 피터 쇼어는 양자컴퓨터가 바로 그 두 문제를 빠르게 풀 수 있음을 보였습니다. RSA도, 디피–헬만도, 타원곡선도 한꺼번에 대상이 됩니다. 게이지의 P 막대가 바닥으로 떨어지는 순간입니다.

비밀키는 사정이 다릅니다. 그로버 알고리즘으로도 강도가 절반으로 줄 뿐입니다. AES-128은 64비트 수준이 되지만, AES-256을 쓰면 여전히 128비트가 남습니다. 길이로 버티는 쪽은 길이를 늘리면 되지만, 수학에 기대는 쪽은 수학 자체가 무너집니다.

<iframe src="/assets/anim/encryption-century/scenes/09-shor.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
RSA-2048을 깨는 데 필요한 큐비트 추정은 2019년 2천만 개에서 2025년 100만 개 미만으로 내려왔습니다. 그리고 이브는 기다릴 필요가 없습니다. 지금 암호문을 모아 두었다가 양자컴퓨터가 생기는 날 열면 되기 때문입니다.

## 격자와 LWE

양자컴퓨터로도 쉽게 풀리지 않는 문제가 필요했습니다. 그 답 가운데 하나가 점들이 규칙적으로 늘어선 격자입니다.

비밀 숫자 두 개, x=2와 y=3을 숨긴다고 해 보겠습니다. 3x+5y=21, 4x+y=11 같은 정확한 식을 주면 중학생도 금방 후습니다. 식끼리 빼 가며 미지수를 하나씩 지워 나가면 되고, 미지수가 수백 개라도 컴퓨터에게는 순식간입니다.

이제 식마다 답을 일부러 살짝 틀리게 적어 둡니다. 21 대신 22, 11 대신 10처럼 1이나 2씩만 어긋나게요. 이 작은 어긋남이 잡음입니다. 그러면 식끼리 곱하고 빼며 미지수를 지우는 동안 어긋남도 함께 불어나서, 미지수가 수백 개에 이르면 마지막에 남는 것은 의미 없는 숫자뿐입니다. 정답 후보를 하나씩 넣어 보는 것도 경우의 수가 너무 많아 불가능합니다. 2005년 레게프가 정리한 이 문제를 LWE, 잡음 섞인 학습 문제라고 부릅니다.

이 식들을 그림으로 그리면, 정답은 규칙적으로 늘어선 격자의 한 점이고 잡음은 그 점에서 살짝 비켜난 위치입니다. 수백 차원 공간에서 비켜난 위치만 보고 원래 격자점을 찾아내는 것, 그게 격자 문제입니다.

<iframe src="/assets/anim/encryption-century/scenes/10-lattice.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
비밀 숫자를 아는 사람에게는 이야기가 다릅니다. 직접 계산해 보면 어긋남이 1이나 2뿐이라는 걸 바로 알 수 있어서, 반올림하듯 잡음을 걸러 내고 메시지를 꺼낼 수 있습니다. 모르는 사람에게는 양자 컴퓨터로도 효율적인 풀이가 알려져 있지 않습니다. 이것이 새 함정문입니다. 소인수분해나 이산로그와 전혀 다른 수학이라 쇼어의 방법이 통하지 않습니다.

## ML-KEM

이제 이 수학을 실제로 키를 주고받는 장치로 만들어야 했습니다. 2016년 NIST는 전 세계에 공모를 열었고, 25개국에서 82개 알고리즘이 들어왔습니다. 유력 후보였던 SIKE는 2022년 노트북 한 코어로 약 10분 만에 깨져 탈락했습니다. 새 수학을 오래 검증해야 하는 이유를 보여 준 사건입니다.

2024년 8월, 격자 기반 Kyber가 FIPS 203 ML-KEM으로 표준이 됩니다. ML-KEM은 말 그대로 '모듈 격자 기반 키 캡슐화 메커니즘'입니다. 앞에서 본 LWE를 그대로 쓰지 않고, 숫자 대신 256개의 계수를 가진 다항식을 한 덩어리로 다루는 모듈 LWE를 씁니다. 잡음 섞인 식을 하나씩 적는 대신 식 256개를 묶어서 다루는 셈이라, 키가 작아지고 계산도 빨라집니다.

작동 방식은 세 단계입니다. 먼저 밥이 키 한 쌍을 만듭니다. 비밀 숫자를 숨긴 잡음 섞인 식 묶음을 공개키로 내놓고, 비밀 숫자는 자기만 갖습니다. 다음으로 앨리스가 이 공개키로 캡슐을 만듭니다. 무작위 비밀을 하나 고르고, 밥의 식 묶음을 섞어 그 비밀을 다시 잡음 속에 숨깁니다. 이브가 이 캡슐을 가로채도 보이는 것은 잡음 섞인 숫자뿐입니다. 마지막으로 밥이 자기 비밀 숫자로 잡음을 걸러 내고 캡슐을 엽니다. 둘이 나눠 갖게 된 32바이트 비밀이 이후 대화를 잠그는 AES의 키가 됩니다.

잡음을 쓰다 보니 아주 드물게 밥이 꺼낸 비밀이 앨리스의 것과 다를 수도 있습니다. 표준에 적힌 그 확률은 ML-KEM-768 기준 2⁻¹⁶⁴·⁸, 사실상 일어나지 않는 수준입니다. 또 이브가 가짜 캡슐을 보내 밥의 반응을 엿보는 공격을 막기 위해, 밥은 캡슐을 연 뒤 같은 과정을 다시 돌려 캡슐이 제대로 만들어졌는지 확인합니다. 다르면 틀렸다고 알려 주는 대신 의미 없는 값을 돌려주어, 이브가 아무 단서도 얻지 못하게 합니다.

ML-KEM에는 세 가지 크기가 있습니다. ML-KEM-512, 768, 1024는 각각 AES-128, 192, 256에 맞먹는 보안 수준을 노립니다. NIST는 기본값으로 가운데인 ML-KEM-768을 권합니다.

<iframe src="/assets/anim/encryption-century/scenes/11-ml-kem.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
대신 대가도 있었습니다. ML-KEM-768의 공개키는 1,184바이트, 캡슐은 1,088바이트입니다. 32바이트인 X25519보다 공개키가 서른일곱 배 커졌습니다. 타원곡선이 애써 줄여 놓은 키 크기가 다시 늘어난 셈입니다.

더 큰 문제는 신뢰였습니다. 근거가 없는 건 아닙니다. 레게프는 LWE를 푸는 것이 격자에서 가장 어려운 경우의 문제를 푸는 것만큼 어렵다는 것을 수학적으로 보였고, 이 공로로 2018년 괴델상을 받았습니다. 하지만 이것도 '이 문제는 어렵다'는 가정 위에 서 있을 뿐, 아무도 못 푼다는 증명은 아닙니다. RSA와 타원곡선은 수십 년 동안 실제 공격을 버텨지만, 격자 암호는 표준이 된 지 이제 막 두 해입니다. SIKE가 보여 주듯, 새 수학은 예상치 못한 곳에서 무너질 수 있습니다. 아직 실전에서 검증받은 시간이 짧은 수학을 얼마나 믿을 수 있을까요.

## 하이브리드

검증된 옛 수학과 양자에 강한 새 수학, 어느 쪽을 믿어야 할까요. 답은 간단했습니다. 둘 다 씁니다. 익숙한 X25519와 새로운 ML-KEM을 함께 걸고, 두 비밀을 합쳐야 키가 나오게 합니다. 하나가 깨져도 다른 하나가 지킵니다.

2026년 8월 이 방식은 RFC 10024로 표준이 됐습니다. 클라우드플레어로 들어오는 브라우저 연결의 73%가 이미 이렇게 연결됩니다.

<iframe src="/assets/anim/encryption-century/scenes/12-hybrid.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
이것으로 가장 급한 불은 꺼졌습니다. 이브는 양자 컴퓨터가 생길 때까지 기다릴 필요가 없었습니다. 지금 암호문을 모아 두었다가 나중에 열면 되니까요. 하이브리드로 키를 나눈 대화는 양자 컴퓨터가 와도 열리지 않도록 설계돼 있어서, 오늘 모아 둔 암호문도 나중에 쓸모가 없어집니다.

하지만 이것은 대화를 잠그는 절반입니다. 키를 나누기 전에, 앨리스는 지금 이야기하는 상대가 정말 밥인지부터 확인해야 합니다. 이브가 중간에서 밥인 척하면, 아무리 튼튼한 자물쇠로 잠가도 이브와 대화하는 셈이니까요. 이 확인을 맡는 것이 서명과 인증서이고, 오늘 웹의 인증서 대부분은 여전히 RSA와 타원곡선 서명에 기댁니다. 서명은 모아 두었다 나중에 여는 공격의 대상은 아니어서 키 교환보다 조금 더 여유가 있었지만, 양자 컴퓨터가 오는 날에는 누구든 밥의 인증서를 위조할 수 있게 됩니다. NIST는 이를 위해 격자 기반 서명 ML-DSA와 해시 기반 서명 SLH-DSA를 ML-KEM과 같은 날 표준으로 내놓았지만, 전 세계 인증서를 바꾸는 일은 이제 시작됐습니다. 그리고 바로 그 자리에서 2026년 가을이 다가옵니다.

## 2026년 가을

2026년 9월, AI 코딩 에이전트들과 한 엔지니어가 35년 묵은 RSA-260을 쪼갰습니다. 저자는 RSA-2048이 아직 약 10억 배 더 어렵다고 했지만, 문턱이 낮아진 것은 분명합니다. 11월 말에는 앤트로픽이 격자 문제에 대한 새 양자 알고리즘을 발표했습니다. 전문가 그룹은 실제 ML-KEM에 쓰기엔 천문학적 규모라 당장 위협은 아니라고 평가했습니다.

12월 초 NSA는 양자내성암호로 즉시 전환하라고 권고했습니다. 미국 정부 기관들은 AI 기업들의 발견이 현재 쓰는 일부 암호에 영향을 준다며, 즉각적인 위협은 아니라고 덧붙였습니다. 크롬은 2027년 3월 15일부터 P-256 인증 기관을 믿지 않겠다고 했고, 클라우드플레어는 완전 전환을 2027년으로 당겼습니다.

<iframe src="/assets/anim/encryption-century/scenes/13-ai-shock.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
한 암호학자는 256비트 타원곡선이 약해졌을 수 있다고 해석했지만, 공식 확인은 아닙니다. 그래도 이 가을이 남긴 교훈은 분명합니다. 이제 절대 깨지지 않을 수학적 알고리즘은 없습니다.

인간 지성의 최고봉인 수학조차 완벽하지 않고, 어떤 알고리즘 하나가 모든 문제를 해결해 주지도 않습니다.

## 크립토 애자일리티

그렇다면 양자컴퓨터에도 절대 깨지지 않는 암호는 올까요. 수학적으로 완벽한 암호는 이미 있습니다. 1949년 섀넌이 증명한, 메시지만큼 긴 키를 한 번만 쓰는 원타임패드입니다. 다만 그 긴 키를 안전하게 나눌 길이 없어서, 우리는 계산상 안전한 쪽을 택해 왔습니다.

양자내성암호도 마찬가지입니다. 증명된 안전이 아니라, 아직 아무도 못 푼 문제에 거는 것입니다. 그래서 업계는 완벽한 자물쇠를 기다리지 않고, 언젠가 깨질 것을 전제로 움직이기 시작했습니다. 이것을 크립토 애자일리티라고 부릅니다. 언제든 암호를 갈아 끼울 수 있게 만드는 설계입니다.

<iframe src="/assets/anim/encryption-century/scenes/14-agility.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
준비는 이미 여러 겹으로 진행되고 있습니다. 격자가 흔들릴 때를 대비해 NIST는 전혀 다른 수학인 HQC를 예비로 골라 뒀습니다. 하이브리드는 두 수학을 겹쳐 걸어, 하나가 무너져도 대화가 지켜지게 했습니다. 교체 시간표도 나왔습니다. NIST 기준으로 RSA와 타원곡선은 2030년 이후 퇴역 단계, 2035년 이후 사용 금지입니다.

## 바꿔 끼우는 힘

지난 100년을 한 줄로 이으면 이렇습니다. 회전자에서 비밀키로, 비밀키를 나누려고 공개키로. 공개키를 가볍게 하려고 타원곡선으로, 짧아진 DES는 AES로. 양자컴퓨터가 공개키를 위협하자 격자로, 그 격자를 믿기 위해 하이브리드로. 그리고 이제는 그 격자마저 언제든 다른 수학으로 바꿔 끼울 수 있게 만듭니다.

<iframe src="/assets/anim/encryption-century/scenes/15-recap.html?ui=0" width="100%" style="aspect-ratio:16/9;border:0;border-radius:12px" loading="lazy"></iframe>
게이지를 되감아 보면 막대는 그동안 몇 번이나 무너지고 다시 섰습니다. 비밀키는 길이로 버텼고, 공개키는 수학을 바꿔 가며 버텼습니다. 앨리스의 `MEET AT NINE` 은 그동안 수없이 다른 방식으로 잠겼습니다. 암호의 역사는 깨지는 역사이고, 그래서 계속 바뀌는 역사입니다.

그래서 지금 물어야 할 것은 어떤 자물쇠가 영원히 버티느냐가 아닙니다. 자물쇠가 깨졌을 때 얼마나 빨리 다른 것으로 갈아 끼울 수 있느냐입니다. 완벽한 한 방이 아니라 언제든 바꿔 끼울 수 있다는 것, 그게 미래 암호 기술의 힘입니다.

## 참고 자료

1. [Enigma machine](https://en.wikipedia.org/wiki/Enigma_machine)
2. [Bombe](https://en.wikipedia.org/wiki/Bombe) · [Marian Rejewski](https://en.wikipedia.org/wiki/Marian_Rejewski)
3. [Communication Theory of Secrecy Systems (Shannon 1949)](https://en.wikipedia.org/wiki/Communication_Theory_of_Secrecy_Systems)
4. [Data Encryption Standard](https://en.wikipedia.org/wiki/Data_Encryption_Standard)
5. [EFF DES cracker](https://en.wikipedia.org/wiki/EFF_DES_cracker)
6. [DES Challenges](https://en.wikipedia.org/wiki/DES_Challenges)
7. [Key size](https://en.wikipedia.org/wiki/Key_size)
8. [AES process](https://en.wikipedia.org/wiki/Advanced_Encryption_Standard_process)
9. [FIPS 197](https://csrc.nist.gov/pubs/fips/197/final)
10. [Diffie & Hellman, New Directions in Cryptography (1976)](https://ee.stanford.edu/~hellman/publications/24.pdf)
11. [Diffie–Hellman key exchange](https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange)
12. [Public-key cryptography](https://en.wikipedia.org/wiki/Public-key_cryptography)
13. [RSA 원 논문](https://people.csail.mit.edu/rivest/Rsapaper.pdf)
14. [RSA Factoring Challenge](https://en.wikipedia.org/wiki/RSA_Factoring_Challenge) · [RSA numbers](https://en.wikipedia.org/wiki/RSA_numbers)
15. [Factoring RSA-260 (Cognition)](https://cognition.com/blog/factoring-rsa-260)
16. [MD5](https://en.wikipedia.org/wiki/MD5)
17. [SHAttered](https://marc-stevens.nl/research/shattered.io/) · [Announcing the first SHA1 collision](https://security.googleblog.com/2017/02/announcing-first-sha1-collision.html)
18. [FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final) · [FIPS 202](https://csrc.nist.gov/pubs/fips/202/final)
19. [Elliptic-curve cryptography](https://en.wikipedia.org/wiki/Elliptic-curve_cryptography) · [Neal Koblitz](https://en.wikipedia.org/wiki/Neal_Koblitz)
20. [Curve25519 논문](https://cr.yp.to/ecdh/curve25519-20060209.pdf) · [Curve25519](https://en.wikipedia.org/wiki/Curve25519)
21. [RFC 8446 (TLS 1.3)](https://www.rfc-editor.org/rfc/rfc8446)
22. [Shor](https://arxiv.org/abs/quant-ph/9508027)
23. [Grover's algorithm](https://en.wikipedia.org/wiki/Grover%27s_algorithm)
24. [Gidney 2025](https://arxiv.org/abs/2505.15917)
25. [Harvest now, decrypt later](https://en.wikipedia.org/wiki/Harvest_now,_decrypt_later)
26. [Learning with errors](https://en.wikipedia.org/wiki/Learning_with_errors)
27. [NIST 첫 PQC 표준 3종](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) · [FIPS 203](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf)
28. [SIKE 공격 (Castryck·Decru)](https://eprint.iacr.org/2022/975)
29. [NIST HQC 선정](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption) · [NIST IR 8545](https://csrc.nist.gov/pubs/ir/8545/final)
30. [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024)
31. [Cloudflare Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/)
32. [CIRG 성명](https://cirg.org/statements/1/)
33. [앤트로픽 격자 연구 보도 (WIRED)](https://www.wired.com/story/anthropic-lattice-post-quantum-encryption-research/) · [Scott Aaronson](https://scottaaronson.blog/?p=10405)
34. [NSA 권고 (CyberScoop)](https://cyberscoop.com/nsa-post-quantum-cryptography-advisory/)
35. [공동 성명 (The Verge)](https://www.theverge.com/ai-artificial-intelligence/1049263/cisa-anthropic-openai-cryptographic-security-statement)
36. [Filippo Valsorda 해석](https://words.filippo.io/nsa-advisory/)
37. [Chrome P-256](https://blog.google/security/keeping-https-connections-safe-in-chrome/)
38. [NIST IR 8547 최종본 (2026-10-27)](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography) · [해설](https://postquantum.com/security-pqc/nist-ir-8547-final/)
39. [Cryptographic agility](https://en.wikipedia.org/wiki/Cryptographic_agility)
40. [CISA·NSA·ONCD 공동 성명](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)
