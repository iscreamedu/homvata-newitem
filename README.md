# 홈바타 신규 아이템 업데이트 공지 제작 도구

- `homvata_update_maker_standalone.html` : 파일 하나로 동작(더블클릭). 
- `index.html` + `style.css` + `app.js` + `assets/` : GitHub Pages 등에 올릴 때 사용. 수정 후 `python3 build_standalone.py` 로 단독 파일 재생성.
- 시트 불러오기: 시트가 '링크가 있는 모든 사용자 보기'로 공유되어 있어야 함. 년도별 시트 주소는 도구 안에서 등록.
- 폰트: Paperlogy, 나눔스퀘어 네오 Heavy, 나눔고딕 Bold, 잘난체2(월 숫자 글리프) 내장.
- 에셋: 피그마 '초등 홈바타 공지'에서 내보낸 PNG (assets/<테마>/, assets/shared/). 디자인이 바뀌면 교체.
