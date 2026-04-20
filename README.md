# DBD 설치파일 사용법

이 설치파일은 다른 와이파이에서 접속하는 것을 기본 전제로 합니다.
친구는 압축을 푼 뒤 `DBD 설치.bat`만 실행하면 됩니다.

## 배포 전에 네가 할 일

1. 네 노트북에서 `dbd 서버\start-server.bat` 실행
2. `dbd 서버\start-tunnel.bat` 실행
3. 터미널에 나온 `https://...trycloudflare.com` 주소 확인
4. 그 주소를 `wss://...trycloudflare.com` 형태로 바꿔서 `server-url.txt`에 저장
5. 이 폴더를 다시 압축해서 친구에게 보내기

`server-url.txt` 예시:

```text
wss://example.trycloudflare.com
```

## 친구가 할 일

1. 압축 풀기
2. `DBD 설치.bat` 실행
3. 자동으로 바탕화면에 `DBD` 폴더 설치
4. 자동으로 DBD 메인 화면 열림

친구는 서버 주소를 입력하지 않아도 됩니다.

## 중요

- `server-url.txt`가 `wss://PUT-YOUR-TUNNEL-URL-HERE` 그대로면 접속되지 않습니다.
- 터널 주소가 바뀌면 이 파일을 바꿔서 다시 압축해야 합니다.
