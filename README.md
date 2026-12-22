# 우리집 레시피 상자

집에서 만든 요리를 모아 둔 휴대폰용 레시피 앱입니다. 빌드 과정 없이 `main` 브랜치가 그대로 GitHub Pages로 나갑니다.

## 새 레시피 추가

`recipes.js`의 `RECIPES` 배열 맨 앞에 항목을 넣고 `main`에 올리면 됩니다. 앱을 다시 열면 새 레시피가 보입니다.

- 항목: `id`(영문, 바꾸지 않기), `title`, `added`(날짜), `category`, `desc`, `prep`(손질 분), `cook`(조리 분), `servings`, `main`(주재료), `photo`(선택), `ingredients`(`name`, `amt`, `unit`), `steps`(`t`, `min`, `d`), `note`
- 단계 글(`d`)에 재료 이름을 재료 목록과 같은 낱말로 적으면 요리 모드에서 그 단계의 재료 양이 함께 보입니다.
- 사진: 1000px 이하 JPEG를 위치 정보 없이 `img/<id>.jpg`로 넣고 `photo`에 경로를 적습니다. 사진을 바꿀 때는 파일 이름도 바꿉니다.

## 파일

- `index.html`: 앱 화면과 동작
- `recipes.js`: 레시피 데이터
- `sw.js`: 인터넷이 없을 때도 열리게 하는 부분
- `manifest.webmanifest`, `icons/`: 홈 화면 설치 정보

즐겨찾기와 장보기 목록은 쓰는 휴대폰 안에만 저장됩니다.
