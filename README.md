# 메모장 & 그림판 (Electron)

간단한 Electron 데스크톱 앱. 탭 하나로 **메모장**과 **그림판**을 전환합니다.

## 기능
- 📝 **메모장**: 텍스트 작성, 파일 열기(.txt), 저장
- 🎨 **그림판**: 자유 그리기, 색상/굵기 조절, 지우개, 전체 지우기, PNG 저장

## 실행
```bash
npm install
npm start
```

## Windows 배포용 빌드
```bash
npm run dist
```
`dist/` 폴더에 NSIS 설치 파일(`.exe`)이 생성됩니다.
> Windows 설치 파일은 Windows 환경(또는 Wine)에서 빌드하는 것을 권장합니다.

## 구성
| 파일 | 역할 |
|------|------|
| `main.js` | Electron 메인 프로세스 (창 생성, 파일 열기/저장) |
| `preload.js` | 렌더러에 안전하게 API 노출 (contextBridge) |
| `index.html` | UI |
| `renderer.js` | 탭 전환 · 메모장 · 그림판 로직 |
