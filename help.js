window.buildHelp = function (A) {
  var I = function (n) { return A('assets/help/' + n); };
  var L = function (no, t) { return '<li><span class="no">' + no + '</span><span>' + t + '</span></li>'; };
  return '' +
  '<div class="h3">전체 작업 흐름</div>' +
  '<div class="flow"><div><b>1. 월 · 시트 확인</b>공지 월과 년도별 시트</div><div><b>2. 내용 입력</b>해시태그·이미지·아이템</div><div><b>3. 점검</b>오류·수정 필요 확인</div><div><b>4. 내보내기</b>zip 저장</div></div>' +
  '<div class="h3">화면 구성</div>' +
  '<img class="shot" src="' + I('shot_main.jpg') + '" alt="화면 구성">' +
  '<ul class="legend">' +
  L(1, '<b>작업파일(json) 불러오기</b> : 이전에 내보낸 json을 불러와 이어서 수정') +
  L(2, '<b>이미지 내보내기 (zip)</b> : 공지 페이지 · 배너 · 작업파일(json) 저장') +
  L(3, '<b>모든 패널 닫기 / 열기</b> : 입력 패널을 한 번에 접거나 펼침') +
  L(4, '<b>입력 패널</b> : 위에서부터 시트 연결 → 컬러 테마 → 월·해시태그 → 코디 이미지 → 아이템 → 일정 → 배너 이미지 → 점검') +
  L(5, '<b>공지 페이지 / 배너</b> : 보기를 전환') +
  L(6, '<b>미리보기</b> : 입력하면 바로 반영 (공지 1280px 기준, 저장은 1.5x)') +
  L(7, '<b>확대 / 축소</b> : 5% 단위') +
  '</ul>' +
  '<div class="h3">월 · 시트 연결</div>' +
  '<ul class="legend">' +
  L(1, '<b>공지 월</b> : 오늘 기준 <b>다음 달</b>이 자동으로 들어가요. 직접 바꿀 수도 있어요. (타이틀 · 서브 타이틀 · 배너 월에 모두 적용)') +
  L(2, '<b>홈바타 관리 시트 연결</b> : 년도별 시트 주소를 등록해 두면 아이템 코드로 이미지 · 카테고리 · 아이템명을 불러와요. 해가 바뀌면 새 시트 주소만 추가하세요.') +
  '</ul><div class="note">시트는 ‘링크가 있는 모든 사용자 보기’로 공유되어 있어야 해요. 월 탭(예: 12월(26-12-01))은 자동으로 찾고, 못 찾으면 탭 이름을 직접 입력할 수 있어요.</div>' +
  '<div class="h3">홈바타 코디 이미지 4종</div>' +
  '<div class="help-row"><img class="shot" src="' + I('shot_codi.jpg') + '" alt="코디 이미지"><ul class="legend" style="margin-top:0">' +
  L(1, '<b>한꺼번에 선택</b> : 이미지 4장을 한 번에 선택하거나 끌어다 놓으면 파일명 순서대로 채워져요.') +
  L(2, '<b>한 장씩 올리기 · 순서 변경</b> : 칸을 클릭해 한 장씩 올리고, 칸을 끌어서 순서를 바꿔요. 칸에 마우스를 올리면 나오는 X로 삭제해요.') +
  '</ul></div><div class="note">이미지 해상도는 1x(칸 크기) 기준 258×280 이상이어야 해요. 저장은 1.5x로 돼요.</div>' +
  '<div class="h3">홈바타 아이템 4종</div>' +
  '<div class="help-row"><img class="shot" src="' + I('shot_items.jpg') + '" alt="아이템"><ul class="legend" style="margin-top:0">' +
  L(1, '<b>코드 4개 한번에 불러오기</b> : 입력한 아이템 코드를 모두 한 번에 불러와요.') +
  L(2, '<b>아이템 코드</b> : hair_B01 처럼 입력하면 이미지 · 카테고리 · 아이템명이 자동으로 채워져요. (Enter 또는 <b>불러오기</b> 버튼도 가능)') +
  L(3, '<b>depth 선택</b> : 1depth / 2depth 라디오 버튼') +
  L(4, '<b>카테고리</b> : 대분류 · 소분류 선택 (1depth면 소분류는 비활성)') +
  L(5, '<b>아이템명</b> : 직접 수정할 수 있고, Enter로 줄바꿈을 넣을 수 있어요.') +
  L(6, '<b>순서 변경</b> : 왼쪽 손잡이를 끌거나 ↑ ↓ 버튼을 눌러요.') +
  '</ul></div><div class="note">아이템 이미지는 1x 기준 200×200 이상이어야 해요. 이미지 칸을 클릭하면 직접 올릴 수 있어요. 시트에서 못 찾은 경우의 오류는 점검에 표시돼요.</div>' +
  '<div class="h3">하단 업데이트 일정</div>' +
  '<ul class="legend">' +
  L(1, '<b>일정 선택</b> : ‘매월 마지막 주 화요일’ 또는 ‘특정 날짜 지정’(날짜를 고르면 강조 문구가 자동 입력돼요).') +
  L(2, '<b>하단 문구 수정</b> : 앞 문구 · 강조 문구(빨간 굵은 글자) · 뒤 문구를 모두 직접 고칠 수 있어요. ‘기본값’ 버튼으로 되돌려요.') +
  '</ul>' +
  '<div class="h3">배너 홈바타 이미지</div>' +
  '<div class="help-row"><img class="shot" src="' + I('shot_banner.jpg') + '" alt="배너 이미지"><ul class="legend" style="margin-top:0">' +
  L(1, '<b>배너 이미지 칸</b> : 클릭하거나 파일을 끌어다 놓아요. 코디 이미지와는 별도로, 배너에만 들어가는 이미지예요.') +
  L(2, '<b>미리보기</b> : 칸에는 실제 배너에 보이는 부분만 보여요. 전신이 다 보이지 않아도 정상이에요.') +
  '</ul></div><div class="note">이미지 해상도는 1x 기준 228×248 이상이어야 해요. 입력 패널에서는 업데이트 일정 아래에 있어요.</div>' +
  '<div class="h3">점검</div>' +
  '<div class="help-row"><img class="shot" src="' + I('shot_check.jpg') + '" alt="점검"><ul class="legend" style="margin-top:0">' +
  L(1, '<b>점검하기</b> : 눌러서 점검을 시작해요. (내보내기 전에도 자동으로 점검해요)') +
  L(2, '<b>결과 개수</b> : 종류별로 색을 나눠 개수를 보여줘요.') +
  '<div class="lvrow" style="flex-direction:column"><div class="box"><span class="lv err">오류</span>반드시 수정</div><div class="box"><span class="lv warn">수정 필요</span>확인 후 수정</div><div class="box"><span class="lv info">안내</span>참고용</div></div>' +
  L(3, '<b>오류 항목</b> : 빈 이미지, 빈 아이템명, 시트 관련 오류 등이에요. 항목을 클릭하면 해당 입력칸으로 이동해요.') +
  L(4, '<b>수정 필요 항목</b> : 해상도가 낮은 이미지, 너무 긴 해시태그 등이에요. 이 항목도 클릭하면 이동해요.') +
  '</ul></div>' +
  '<div class="h3">폰트 설치</div>' +
  '<p><a class="btn" href="' + A('assets/fonts.zip') + '" download="homvata_update_fonts.zip" style="text-decoration:none;color:inherit">' + window.ic('download', 16) + '폰트 내려받기 (zip)</a></p>' +
  '<ul class="legend"><li>필요 폰트 : Paperlogy, NanumSquare Neo, 잘난체2(Jalnan 2), 나눔고딕 Bold</li><li>zip 압축 풀기 → 폰트 전체 선택 → 우클릭 [설치] (Mac은 더블클릭 → 서체 설치) → 이 제작 도구 새로고침(F5)</li></ul>' +
  '<div class="note"><b>참고</b> : 이 도구는 폰트를 내장하고 있어 설치하지 않아도 이미지가 정상 출력돼요. 설치는 디자인 파일을 직접 열어 작업할 때만 필요해요.</div>' +
  '<div class="h3">내보내기</div>' +
  '<ul class="legend"><li><span>•</span><span><b>이미지 내보내기 (zip)</b> → 공지 페이지(homvata_update_YYMM.jpg · 1.5x JPEG · 1MB 이하) + 배너(homvata_update_banner_YYMM.png · 2x PNG · 50KB 이하) + 작업파일(json)</span></li></ul>' +
  '<div class="note"><b>작업 기록은 저장되지 않아요</b><br>새로고침하면 사라지므로 작업 후 반드시 zip으로 내보내세요.<br>이어서 작업할 때는 zip 안의 json을 불러오세요.</div>';
};
