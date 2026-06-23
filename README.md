# 뉴웨이브컨설팅 멀티링크 페이지

## 로컬에서 미리보기 (선택)
```
npm install
npm run dev
```

## Vercel 배포 — GitHub 이용

### 1. GitHub에 올리기
1. github.com 에서 로그인 → 우측 상단 **+** → **New repository**
2. Repository name: `newwave-link` (원하는 이름) → **Create repository**
3. 이 폴더 전체를 컴퓨터 어딘가에 두고, 터미널에서:
   ```
   cd newwave-link
   git init
   git add .
   git commit -m "초기 커밋"
   git branch -M main
   git remote add origin https://github.com/내깃헙아이디/newwave-link.git
   git push -u origin main
   ```
   (터미널이 익숙하지 않으면 GitHub Desktop 앱을 써도 됩니다 — 폴더 추가 후 Publish 버튼만 누르면 됨)

### 2. Vercel에 연결
1. vercel.com 접속 → GitHub 계정으로 로그인/가입
2. **Add New → Project**
3. 방금 만든 `newwave-link` 저장소 선택 → **Import**
4. Framework Preset이 자동으로 **Vite**로 잡힘 (안 잡히면 직접 Vite 선택)
5. 설정 그대로 두고 **Deploy** 클릭
6. 1~2분 후 `newwave-link.vercel.app` 같은 주소 발급됨

### 3. 인스타그램에 연결
- 발급받은 주소를 인스타그램 프로필 → "링크 추가"에 붙여넣기
- 나중에 도메인을 따로 사용하려면 Vercel 프로젝트 → Settings → Domains에서 연결 가능

## 수정하고 싶을 때
- 코드를 고치고 `git add . && git commit -m "수정" && git push` 하면 Vercel이 자동으로 재배포합니다.
- 사이트 자체의 "편집하기" 버튼으로 글자/링크 수정도 가능하지만, 이건 **그 브라우저에만** 저장됩니다 (localStorage 방식). 영구적으로 모두에게 보이는 내용을 바꾸려면 `src/App.jsx`의 `DEFAULT_DATA` 부분을 코드로 직접 고쳐서 다시 push 하는 게 안전합니다.
