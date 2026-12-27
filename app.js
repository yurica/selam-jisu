'use strict';
const strings = {
 "median": [
  "Median views per video",
  "영상별 조회수 중앙값",
  "የዕይታ ብዛት መካከለኛ ዋጋ"
 ],
 "tag": [
  "TikTok partnerships in Amharic",
  "암하라어 틱톡 브랜드 협업",
  "በአማርኛ የቲክቶክ የብራንድ ትብብር"
 ],
 "date": [
  "26 Dec 2026",
  "2026년 12월 26일",
  "እ.ኤ.አ. ዲሴምበር 26፣ 2026"
 ],
 "views": [
  "Views",
  "조회수",
  "ዕይታዎች"
 ],
 "comments": [
  "Comments",
  "댓글",
  "አስተያየቶች"
 ],
 "shares": [
  "Shares",
  "공유",
  "ማጋራቶች"
 ],
 "saves": [
  "Saves",
  "저장",
  "ተቀምጧል"
 ],
 "likes": [
  "Likes",
  "좋아요",
  "ወደድኩት"
 ],
 "stathead": [
  "TikTok in numbers",
  "틱톡 채널 성과",
  "የጂሱ የቲክቶክ ገጽ በቁጥር"
 ],
 "video": [
  "Video",
  "영상",
  "ቪዲዮ"
 ],
 "total": [
  "Total",
  "합계",
  "ድምር"
 ],
 "notes": [
  "Public TikTok counts on 26 Dec 2026. The latest 10 videos exclude pinned posts. TikTok rounds some view counts, so the total, median and engagement rate are approximate.",
  "2026년 12월 26일 틱톡 공개 수치입니다. 상단 고정 영상을 제외한 최신 10편을 집계했습니다. 일부 조회수는 틱톡에서 반올림해 표시하므로 합계와 중앙값, 참여율은 근삿값입니다.",
  "መረጃው እ.ኤ.አ. ዲሴምበር 26፣ 2026 በቲክቶክ ላይ ከታየው የተወሰደ ነው። በገጹ አናት ላይ የተሰኩትን ሳይጨምር የቅርብ ጊዜ 10 ቪዲዮዎችን ያካትታል። ቲክቶክ አንዳንድ ቁጥሮችን አጠጋግቶ ስለሚያሳይ ድምሩ፣ መካከለኛው የዕይታ ብዛትና የተሳትፎ መጠኑ ግምታዊ ናቸው።"
 ],
 "formula": [
  "Engagement rate = (likes + comments + shares) ÷ total views × 100",
  "참여율 = (좋아요 + 댓글 + 공유) ÷ 총조회수 × 100",
  "የተሳትፎ መጠን = (የ«ወደድኩት» ምልክቶች + አስተያየቶች + ማጋራቶች) ÷ ጠቅላላ ዕይታዎች × 100"
 ],
 "v0": [
  "Ramyeon at 11 p.m.",
  "밤 11시의 라면",
  "የሌሊት ራምዮን በኮሪያ"
 ],
 "v1": [
  "One Amharic word",
  "암하라어 한 단어",
  "አንድ የአማርኛ ቃል"
 ],
 "v2": [
  "Evening hair care",
  "저녁 헤어케어 루틴",
  "የምሽት የፀጉር እንክብካቤ"
 ],
 "v3": [
  "Amharic and Korean",
  "암하라어와 한국어",
  "አማርኛና ኮሪያኛ"
 ],
 "v4": [
  "Ethiopian names",
  "에티오피아 이름 읽기",
  "የተለመዱ የኢትዮጵያ ስሞች"
 ],
 "v5": [
  "A burger in Korea",
  "한국의 햄버거",
  "የኮሪያ ሃምበርገር"
 ],
 "v6": [
  "Nighttime skin care",
  "저녁 스킨케어",
  "የምሽት የቆዳ እንክብካቤ"
 ],
 "v7": [
  "Visiting Hongdae",
  "홍대 나들이",
  "ጉብኝት በሆንግዴ"
 ],
 "v8": [
  "A tongue twister",
  "암하라어 발음 도전",
  "የአማርኛ ምላስ አጣማጅ"
 ],
 "v9": [
  "A walk in Myeongdong",
  "명동 산책",
  "በሚዮንግዶንግ ጎዳናዎች"
 ],
 "c0": [
  "Language apps",
  "언어 학습 앱",
  "የቋንቋ መማሪያ መተግበሪያ"
 ],
 "q0": [
  "Which word should I learn next?",
  "다음엔 어떤 단어를 배울까요?",
  "ቀጥሎ የትኛውን ቃል ልማር?"
 ],
 "a0": [
  "I pick an Amharic word from the comments, try it out in your app, then use it in a sentence.",
  "댓글에서 고른 암하라어 단어를 앱으로 연습합니다. 연습 전후의 발음을 비교한 뒤, 짧은 문장으로 말해 봅니다.",
  "ጂሱ ከአስተያየቶቹ ውስጥ አንድ የአማርኛ ቃል ትመርጣለች። በመተግበሪያው አጠራሩን ከተለማመደች በኋላ ቃሉን በዓረፍተ ነገር ትጠቀምበታለች።"
 ],
 "c1": [
  "Beauty",
  "뷰티",
  "የውበት ምርቶች"
 ],
 "q1": [
  "When do you use this?",
  "이 제품은 언제 바르나요?",
  "ይህን ምርት መቼ ነው የምትቀቢው?"
 ],
 "a1": [
  "I answer a viewer’s question by showing when I use your product in my evening routine and how much I apply.",
  "시청자의 질문에 저녁 스킨케어 영상으로 답합니다. 제품을 바르는 순서와 한 번에 쓰는 양을 보여 줍니다.",
  "ጂሱ ለተመልካች ጥያቄ መልስ ስትሰጥ፣ ከመተኛቷ በፊት ምርቱን መቼና ምን ያህል እንደምትቀባ ታሳያለች።"
 ],
 "c2": [
  "Food",
  "식품·외식",
  "ምግብ"
 ],
 "q2": [
  "Which would you order first?",
  "둘 중 어떤 메뉴를 먼저 주문할까요?",
  "ከሁለቱ የትኛውን ቀድማችሁ ታዛላችሁ?"
 ],
 "a2": [
  "I try two flavors, describe the difference in Amharic and ask viewers to vote for their favorite in the comments.",
  "두 가지 메뉴를 맛보고 차이를 암하라어로 설명합니다. 시청자는 댓글로 먼저 주문하고 싶은 메뉴에 투표합니다.",
  "ጂሱ ሁለት ዓይነት ምግብ ቀምሳ የጣዕማቸውን ልዩነት በአማርኛ ትገልጻለች። ተመልካቾች በአስተያየት መስጫው ላይ ድምፃቸውን ይሰጣሉ።"
 ],
 "c3": [
  "Mobile & travel",
  "스마트폰·여행",
  "ስልክና ጉዞ"
 ],
 "q3": [
  "Where should we go next?",
  "다음엔 서울 어디를 걸어 볼까요?",
  "ቀጥሎ የት እንሂድ?"
 ],
 "a3": [
  "I film a night walk through Myeongdong on your phone, give directions in Amharic and let viewers choose my next stop.",
  "스마트폰 한 대로 명동의 밤을 찍고 암하라어로 길을 안내합니다. 다음에 찾아갈 동네는 시청자가 고릅니다.",
  "ጂሱ ማታ በሚዮንግዶንግ ጎዳናዎች እየተዘዋወረች በአንድ ስልክ ትቀርጻለች። አቅጣጫውን በአማርኛ ትገልጻለች። ቀጥሎ የምትሄድበትን ቦታ ተመልካቾቿ ይመርጣሉ።"
 ],
 "brief": [
  "Tell me about your product, where you sell it and when you’d like to launch.",
  "어떤 제품을 어느 나라에 소개하고 싶으신가요? 판매처와 희망 일정도 함께 알려주세요.",
  "ስለ ምርትዎ፣ ስለሚሸጥበት ገበያና ስለ ማስተዋወቂያው ቀን ይንገሩኝ።"
 ],
 "videos": [
  "Videos",
  "대표 영상",
  "ቪዲዮዎች"
 ],
 "partnerships": [
  "Campaign ideas",
  "광고 아이디어",
  "የቪዲዮ ሐሳቦች"
 ],
 "contact": [
  "Get in touch",
  "협업 문의",
  "ያግኙኝ"
 ],
 "bio": [
  "I’m a Korean creator learning Amharic from my viewers. I bring your brand into my daily life in Seoul, from a late-night bowl of ramyeon to my evening skincare routine.",
  "시청자에게 암하라어를 배우는 한국인 크리에이터 지수입니다. 서울에서 즐겨 먹는 야식부터 매일 쓰는 화장품까지, 제 일상 속 브랜드를 암하라어로 소개해요.",
  "በሴኡል ሆኜ በአማርኛ የቲክቶክ ቪዲዮዎችን የምሠራ ኮሪያዊት ነኝ። ከተመልካቾቼ ጋር አዳዲስ ቃላትን እማራለሁ፣ የኮሪያ ምግቦችን እቀምሳለሁ፣ የውበት ምርቶችንም በራሴ እሞክራለሁ።"
 ],
 "watch": [
  "Watch on TikTok",
  "틱톡에서 보기",
  "በቲክቶክ ይመልከቱ"
 ],
 "kit": [
  "Media kit",
  "소개서 받기",
  "መተዋወቂያዬን ያውርዱ"
 ],
 "followers": [
  "TikTok followers",
  "틱톡 팔로워",
  "የቲክቶክ ተከታዮች"
 ],
 "totalviews": [
  "Views across 10 videos",
  "영상 10편 총조회수",
  "የ10 ቪዲዮዎች ዕይታዎች"
 ],
 "er": [
  "Engagement by views",
  "조회수 대비 참여율",
  "የተሳትፎ መጠን"
 ],
 "note": [
  "TikTok · Latest 10 non-pinned videos as of Dec 26, 2026.",
  "2026년 12월 26일 틱톡 공개 수치 · 고정 영상 제외 최근 10편",
  "ቲክቶክ · እ.ኤ.አ. ዲሴምበር 26፣ 2026 ድረስ የተለቀቁ 10 የቅርብ ጊዜ ቪዲዮዎች።"
 ],
 "statButton": [
  "See all 10 results",
  "10편 상세 성과 보기",
  "የ10 ቪዲዮዎችን ውጤት ይመልከቱ"
 ],
 "featured": [
  "Standout TikToks",
  "반응이 좋았던 영상",
  "ጥሩ ምላሽ ያገኙ የቲክቶክ ቪዲዮዎቼ"
 ],
 "work": [
  "Work with me",
  "함께 만들어요",
  "አብረን እንሥራ"
 ],
 "invite": [
  "Here’s how I’d build a sponsored TikTok around something my viewers can try, teach or vote on. Pick a category to see an idea and a related video.",
  "시청자가 알려주는 한마디부터 직접 고르는 메뉴까지, 브랜드와 함께 만들 수 있는 광고 기획안입니다. 업종별로 아이디어와 관련 영상을 확인해 보세요.",
  "ከብራንድዎ ጋር በመተባበር ልሠራቸው የምችላቸውን ቪዲዮዎች ምሳሌዎች ከታች ይመልከቱ። አንድ ዘርፍ መርጠው ሐሳቡንና ተዛማጅ ቪዲዮውን ይመልከቱ።"
 ],
 "compose": [
  "Write an email",
  "메일 작성",
  "ኢሜይል ይጻፉ"
 ],
 "copy": [
  "Copy email",
  "주소 복사",
  "አድራሻውን ይቅዱ"
 ],
 "success": [
  "Email address copied.",
  "이메일 주소를 복사했습니다.",
  "የኢሜይል አድራሻው ተቀድቷል።"
 ],
 "fail": [
  "Select the email address above and copy it.",
  "위 주소를 선택해 복사해 주세요.",
  "ከላይ ያለውን የኢሜይል አድራሻ መርጠው ይቅዱ።"
 ],
 "all": [
  "All",
  "전체",
  "ሁሉም"
 ],
 "words": [
  "Language",
  "언어",
  "ቋንቋ"
 ],
 "beauty": [
  "Beauty",
  "뷰티",
  "ውበት"
 ],
 "food": [
  "Food",
  "먹거리",
  "ምግብ"
 ],
 "seoul": [
  "Seoul",
  "서울",
  "ሴኡል"
 ],
 "categories": [
  "Video categories",
  "영상 주제",
  "የቪዲዮ ዓይነቶች"
 ],
 "skip": [
  "Skip to content",
  "본문으로 이동",
  "ወደ ዋናው ይዘት"
 ],
 "close": [
  "Close",
  "닫기",
  "ዝጋ"
 ],
 "menu": [
  "Menu",
  "메뉴",
  "ምናሌ"
 ],
 "lang": [
  "Language",
  "언어 선택",
  "ቋንቋ ይምረጡ"
 ],
 "subject": [
  "Partnership inquiry for Selam Jisu",
  "Selam Jisu 브랜드 협업 문의",
  "ከጂሱ ጋር ስለ ሥራ ትብብር"
 ],
 "more": [
  "Show four more",
  "영상 4편 더 보기",
  "ተጨማሪ 4 ቪዲዮዎችን ይመልከቱ"
 ],
 "less": [
  "Show fewer",
  "접기",
  "ያሳጥሩ"
 ],
 "form": [
  "Brand or product\nTarget audience and country\nStore or purchase link\nProposed launch date\nBudget and usage rights",
  "브랜드 또는 제품명\n주요 고객층과 판매 국가\n판매처 또는 구매 링크\n희망 게시일\n예산 및 영상 사용 범위",
  "ብራንድ ወይም ምርት\nየታለመው ተመልካችና አገር\nመደብር ወይም የግዢ አገናኝ\nየስርጭት ቀን\nበጀትና የአጠቃቀም መብት"
 ],
 "results": [
  "Results",
  "주요 성과",
  "ውጤቶች"
 ],
 "formats": [
  "Partnerships",
  "협업 방식",
  "ትብብር"
 ],
 "cta": [
  "Work with Jisu",
  "지수와 협업하기",
  "ከጂሱ ጋር ይሥሩ"
 ],
 "account": [
  "6,284 followers",
  "팔로워 6,284명",
  "6,284 ተከታዮች"
 ],
 "topShot": [
  "49.6K views",
  "조회수 49,600회",
  "49,600 ዕይታዎች"
 ],
 "growth": [
  "TikTok follower growth",
  "틱톡 팔로워 증가율",
  "የቲክቶክ ተከታዮች ዕድገት"
 ],
 "gain": [
  "2,305 more followers in five months",
  "5개월간 팔로워 2,305명 증가",
  "በአምስት ወራት 2,305 ተከታዮች ጨምረዋል"
 ],
 "startDate": [
  "Jul 27, 2026",
  "2026. 7. 27.",
  "27 ጁላይ 2026"
 ],
 "endDate": [
  "Dec 26, 2026",
  "2026. 12. 26.",
  "26 ዲሴምበር 2026"
 ],
 "audience": [
  "Audience response",
  "시청자 반응",
  "የተመልካቾች ምላሽ"
 ],
 "proof": [
  "6 of 10 videos passed 10,000 views",
  "10편 중 6편이 조회수 1만 회를 넘었어요",
  "ከ10 ቪዲዮዎች ውስጥ 6ቱ ከ10,000 ጊዜ በላይ ታይተዋል"
 ],
 "storyCopy": [
  "My videos on Amharic words and Ethiopian names drew 436 comments and 813 shares between them.",
  "암하라어 한 단어를 배우고 에티오피아 이름을 읽어 본 두 영상에 댓글 436개가 달렸어요. 두 영상의 공유 횟수는 총 813회예요.",
  "ስለ አማርኛ ቃላትና ስለ ኢትዮጵያውያን ስሞች የሠራኋቸው ሁለት ቪዲዮዎች በድምሩ 436 አስተያየቶችን አግኝተው 813 ጊዜ ተጋርተዋል።"
 ],
 "popular": [
  "Most viewed",
  "조회수 1위",
  "ብዙ ዕይታ"
 ],
 "mostShared": [
  "Most shared",
  "공유 1위",
  "ብዙ ማጋራት"
 ],
 "ideaHead": [
  "Your brand in Seoul",
  "서울에서 만나는 브랜드",
  "ብራንድዎ በሴኡል"
 ],
 "discuss": [
  "Discuss this idea",
  "이 아이디어로 문의하기",
  "ስለዚህ ሐሳብ ያነጋግሩኝ"
 ],
 "reference": [
  "Related TikTok",
  "참고 영상",
  "ተዛማጅ ቪዲዮ"
 ],
 "packages": [
  "Ways to work together",
  "브랜드에 맞는 협업 방식",
  "የትብብር አማራጮች"
 ],
 "pack0": [
  "One TikTok",
  "틱톡 1편",
  "አንድ የቲክቶክ ቪዲዮ"
 ],
 "pack1": [
  "Three-part series",
  "틱톡 시리즈 3편",
  "ባለ 3 ክፍል የቲክቶክ ተከታታይ ቪዲዮ"
 ],
 "pack2": [
  "Brand channel video",
  "브랜드 채널용 영상",
  "ለብራንድዎ ቻናል የሚዘጋጅ ቪዲዮ"
 ],
 "len0": [
  "1 × 20–30 sec",
  "20~30초 × 1편",
  "1 × 20–30 ሰከንድ"
 ],
 "len1": [
  "3 × 20–45 sec",
  "20~45초 × 3편",
  "3 × 20–45 ሰከንድ"
 ],
 "len2": [
  "1 × 30–60 sec",
  "30~60초 × 1편",
  "1 × 30–60 ሰከንድ"
 ],
 "scope0": [
  "I try your product on @selam.jisu and ask viewers a question. You get a performance report seven days after posting.",
  "제품을 직접 써 보고 시청자에게 질문을 던집니다. @selam.jisu에 게시하고 7일 뒤 성과를 공유합니다.",
  "ምርትዎን ሞክሬ ለተመልካቾች ጥያቄ አቀርባለሁ። ቪዲዮው በ@selam.jisu ከተለቀቀ ከ7 ቀናት በኋላ የውጤት ሪፖርት ይደርስዎታል።"
 ],
 "scope1": [
  "I introduce your product, answer a viewer’s question, then share a follow-up on @selam.jisu. You get a report on all three videos.",
  "제품을 소개하고 댓글에 답한 뒤 후기를 전합니다. @selam.jisu에 세 편을 게시하고 캠페인 종료 후 성과를 정리해 드립니다.",
  "ምርትዎን አስተዋውቃለሁ፣ ለተመልካች ጥያቄ እመልሳለሁ፣ ከዚያም ተሞክሮዬን አካፍላለሁ። በ@selam.jisu የተለቀቁትን ሦስቱን ቪዲዮዎች የሚያካትት ሪፖርት ያገኛሉ።"
 ],
 "scope2": [
  "I film and edit a vertical video for your team to publish on your own channels. Posting on my TikTok is optional.",
  "브랜드가 직접 게시할 세로 영상을 촬영하고 편집해 전달합니다. 지수의 틱톡 게시는 별도로 협의할 수 있습니다.",
  "በራስዎ ቻናል እንዲለቁት ቁመታዊ ቪዲዮ ቀርጬና አርሜ አስረክባለሁ። በእኔ ቲክቶክ ላይ ስለመልቀቅ ለብቻ መነጋገር እንችላለን።"
 ],
 "ask": [
  "Request a quote",
  "견적 문의",
  "ዋጋ ይጠይቁ"
 ],
 "how": [
  "How it works",
  "진행 과정",
  "የሥራ ሂደት"
 ],
 "steps": [
  "Share your product, target market and launch date. Before filming in Seoul, we agree on the concept, fee and usage rights, including any paid ads. I deliver the video in Amharic with English subtitles.",
  "제품과 판매 국가, 희망 일정을 알려주세요. 촬영 전에 콘셉트와 제작비, 유료 광고를 포함한 영상 사용 범위를 협의합니다. 서울에서 암하라어로 촬영하고 영어 자막을 더합니다.",
  "ምርትዎን፣ የታለመውን ገበያና የማስተዋወቂያ ቀኑን ያሳውቁኝ። ከቀረጻ በፊት በቪዲዮው ሐሳብ፣ በክፍያና በአጠቃቀም መብት ላይ እንስማማለን። በሴኡል በአማርኛ ቀርጬ የእንግሊዝኛ ጽሑፍ እጨምራለሁ።"
 ],
 "choose": [
  "Partnership format",
  "협업 방식 선택",
  "የትብብር ዓይነት ይምረጡ"
 ],
 "unsure": [
  "Let’s decide together",
  "상담 후 결정",
  "ገና አልወሰንኩም"
 ],
 "rises": [
  "Follower count",
  "팔로워 수",
  "የተከታዮች ብዛት"
 ],
 "deal": [
  "Video concept",
  "광고 기획안",
  "የቪዲዮ ሐሳብ"
 ],
 "clipViews": [
  "{n} views",
  "조회 {n}회",
  "{n} ዕይታዎች"
 ],
 "clipShares": [
  "{n} shares",
  "공유 {n}회",
  "{n} ማጋራቶች"
 ],
 "clipSaves": [
  "{n} saves",
  "저장 {n}회",
  "{n} ጊዜ ተቀምጧል"
 ],
 "ranking": [
  "Rankings are based on the latest 10 non-pinned videos as of Dec 26, 2026.",
  "2026년 12월 26일 기준, 고정 영상을 제외한 최근 10편 안에서 매긴 순위입니다.",
  "ደረጃው እ.ኤ.አ. ዲሴምበር 26፣ 2026 ድረስ በተለቀቁት 10 የቅርብ ጊዜ ቪዲዮዎች ላይ የተመሠረተ ነው። በገጹ አናት ላይ የተሰኩትን አያካትትም።"
 ]
};
const videos = [
 [
  "7722608941393251591",
  "ramyeon",
  "food",
  12400,
  1732,
  38,
  170,
  76
 ],
 [
  "7720321794233699636",
  "amharic",
  "words",
  49600,
  4891,
  256,
  403,
  318
 ],
 [
  "7718482952883129621",
  "routine",
  "beauty",
  10200,
  1050,
  52,
  75,
  120
 ],
 [
  "7717724125313256725",
  "language",
  "words",
  1777,
  232,
  18,
  0,
  30
 ],
 [
  "7716616784580709639",
  "names",
  "words",
  22800,
  3008,
  180,
  410,
  185
 ],
 [
  "7714752233513995521",
  "burger",
  "food",
  4712,
  610,
  32,
  31,
  63
 ],
 [
  "7713675700754222344",
  "beauty",
  "beauty",
  11000,
  1635,
  45,
  73,
  100
 ],
 [
  "7712146205320547604",
  "seoul",
  "seoul",
  4604,
  857,
  47,
  15,
  103
 ],
 [
  "7710306588531100936",
  "jisu",
  "words",
  8922,
  953,
  69,
  95,
  99
 ],
 [
  "7708852372117835029",
  "myeongdong",
  "seoul",
  20300,
  2596,
  107,
  137,
  219
 ]
];
const locales=['en','ko','am'];
let language=0,active='all',more=false;
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q));
const t=k=>strings[k][language];
const fmt=n=>n.toLocaleString('en-US');
const clip=i=>'https://www.tiktok.com/@selam.jisu/video/'+videos[i][0];
const topics=['all','words','beauty','food','seoul'];
const details=$('#details'), reach=$('#reach');
const pick=$('#pick'),languages=$('#languages'),menu=$('#hamb'),nav=$('#nav');
const clipCount=(key,n)=>t('clip'+key).replace('{n}',fmt(n));
const peak=k=>videos.reduce((best,row,i)=>row[k]>videos[best][k]?i:best,0);
const peakViews=peak(3), peakShares=peak(6);
const linkToVideo=i=>`href="${clip(i)}" target="_blank" rel="noopener noreferrer"`;
const arrowIcon='<svg aria-hidden="true"><use href="#up"/></svg>';
function drawGallery(){
  const items=[1,4,9,0,2,6,5,3].filter(i=>active==='all'||videos[i][2]===active);
  const subset=more||active!=='all'?items:items.slice(0,4);
  $('#gallery').innerHTML=subset.map(i=>{
    const [,pic,kind,count,,,shares,saves]=videos[i];
    const honor=i===peakViews?t('popular'):i===peakShares?t('mostShared'):'';
    const outcome=clipCount('Views',count);
    const extra=shares>=saves?clipCount('Shares',shares):clipCount('Saves',saves);
    return `<a class="movie ${pic}" ${linkToVideo(i)} aria-label="${[honor,t('v'+i),outcome,extra,t('watch')].filter(Boolean).join(' · ')}">
      <div class="still"><img alt="" src="./media/${pic}.jpg" loading="lazy"><span class="movie-play${honor?' ranked':''}"><svg aria-hidden="true"><use href="#play"/></svg>${honor?'<span class="rank">'+honor+'</span>':''}</span></div>
      <div class="movie-bio"><small>${t(kind)}</small>${arrowIcon}</div>
      <h3>${t('v'+i)}</h3>
      <div class="filmCounts"><b>${outcome}</b><span>${extra}</span></div>
    </a>`
  }).join('');
  all('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===active)));
  $('#more').hidden=active!=='all';
  $('#more').textContent=t(more?'less':'more');
  $('#more').setAttribute('aria-expanded',String(more));
}
const show=document.createElement('button');show.id='more';show.className='pill outline';show.setAttribute('aria-controls','gallery');$('#gallery').after(show);
show.addEventListener('click',()=>{more=!more;drawGallery();if(more)all('.movie')[4].focus();else $('#videos').scrollIntoView({block:'start'})});
function populate(){
  $('#filters').innerHTML=topics.map(k=>`<button data-filter="${k}" aria-controls="gallery">${t(k)}</button>`).join('');
  $('#filters').ariaLabel=t('categories');drawGallery();
  const current=$('#ideas details[open]')?.dataset.id??'0';
  $('#ideas').innerHTML=[0,1,2,3].map(i=>{
    const example=[4,6,0,9][i];
    return `<details name="ideas" data-id="${i}" ${current===String(i)?'open':''}>
      <summary>${t('c'+i)}<span aria-hidden="true"></span></summary>
      <div class="story"><h3>${t('q'+i)}</h3><p>${t('a'+i)}</p>
        <a class="reference" ${linkToVideo(example)}>${t('reference')} · ${t('v'+example)} · ${clipCount('Views',videos[example][3])} ${arrowIcon}</a>
        <button class="discuss" data-inquire data-idea="${i}">${t('discuss')}<svg aria-hidden="true"><use href="#arrow"/></svg></button>
      </div>
    </details>`
  }).join('');
  $('.proofLinks').innerHTML=[1,4].map(i=>`<a ${linkToVideo(i)}>${t('v'+i)} ${arrowIcon}</a>`).join('');
  $('.packs').innerHTML=[0,1,2].map(i=>`<article>
    <div class="duration"><svg aria-hidden="true"><use href="#star"/></svg>${t('len'+i)}</div>
    <h3>${t('pack'+i)}</h3><p>${t('scope'+i)}</p>
    <button data-inquire data-pack="${i}" aria-label="${t('pack'+i)} · ${t('ask')}" class="quote">${t('ask')}<svg aria-hidden="true"><use href="#arrow"/></svg></button>
  </article>`).join('');
  const totals=[3,4,5,6,7].map(k=>videos.reduce((sum,v)=>sum+v[k],0));
  const counts=videos.map(v=>v[3]).sort((a,b)=>a-b);
  const mid=Math.floor(counts.length/2);
  const median=counts.length%2?counts[mid]:(counts[mid-1]+counts[mid])/2;
  const [views,likes,comments,shares]=totals;
  const summary={totalviews:fmt(views),median:fmt(median),er:((likes+comments+shares)*100/views).toFixed(1)+'%',shares:fmt(shares)};
  all('[data-stat]').forEach(el=>el.textContent=summary[el.dataset.stat]);
  $('.median').textContent=t('median')+'  ≈  '+fmt(median);
  const metrics=['views','likes','comments','shares','saves'];
  const cells=ns=>ns.map((n,i)=>'<td data-label="'+t(metrics[i])+'">'+fmt(n)+'</td>').join('');
  $('table').innerHTML='<thead><tr>'+['video',...metrics].map(k=>'<th scope="col">'+t(k)+'</th>').join('')+'</tr></thead><tbody>'+videos.map((v,i)=>`<tr><th scope="row"><a href="${clip(i)}" target="_blank" rel="noopener noreferrer">${t('v'+i)}</a></th>${cells(v.slice(3))}</tr>`).join('')+'</tbody><tfoot><tr><th scope="row">'+t('total')+'</th>'+cells(totals)+'</tr></tfoot>';
}
function render(){
 const q=new URLSearchParams(location.search).get('lang');
 language=Math.max(0,locales.indexOf(q));
 const iso=locales[language];
 document.documentElement.lang=iso;
 document.title='Selam Jisu | '+t('tag');
 $('meta[name="description"]').content=t('bio');
 all('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 all('[data-alt]').forEach(el=>el.alt=t(el.dataset.alt));
 all('.kit').forEach(a=>a.href='./kits/Selam-Jisu-Brand-Profile-'+iso.toUpperCase()+'.pdf');
 all('[data-lang]').forEach(a=>a.setAttribute('aria-current',String(a.dataset.lang===iso)));
 $('#lc').textContent=['EN','KO','AM'][language];
 pick.setAttribute('aria-label',t('lang')+' · '+$('#lc').textContent);
 menu.setAttribute('aria-label',t('menu'));nav.setAttribute('aria-label',t('menu'));
 all('[data-close]').forEach(b=>b.setAttribute('aria-label',t('close')));
 populate();
 if(reach.open)makeEmail();
}
$('#filters').addEventListener('click',e=>{const btn=e.target.closest('button');if(btn){active=btn.dataset.filter;more=false;drawGallery()}});
const setLangPanel=open=>{languages.hidden=!open;pick.setAttribute('aria-expanded',String(open))};
const setNav=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))};
menu.onclick=()=>{
 const open=!nav.classList.contains('open');
 setNav(open);
 if(open)nav.querySelector('a').focus({preventScroll:true});
};
matchMedia('(max-width:910px)').addEventListener('change',()=>setNav(false));
pick.onclick=()=>setLangPanel(languages.hidden);
document.addEventListener('click',e=>{
  if(!e.target.closest('.lang'))setLangPanel(false);
  if(!e.target.closest('#hamb'))setNav(false);
  const a=e.target.closest('[data-lang]');
  if(a&&location.protocol!=='file:'&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();const dest=new URL(location.href);dest.searchParams.set('lang',a.dataset.lang);history.pushState({},'',dest);render();setLangPanel(false);pick.focus({preventScroll:true})}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.lang'))setLangPanel(false);if(!e.target.closest('header'))setNav(false)});
window.addEventListener('popstate',()=>{if(document.documentElement.lang!==(new URLSearchParams(location.search).get('lang')||'en'))render()});
window.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!languages.hidden){setLangPanel(false);pick.focus()}else if(nav.classList.contains('open')){setNav(false);menu.focus()}}});
const format=$('#format'), chosen=$('#chosenIdea');
let idea;
function makeEmail(){
  const pack=format.value===''?t('unsure'):t('pack'+format.value);
  const subject=[t('subject'),pack].join(' · ');
  const body=[pack,idea==null?'':t('c'+idea)+' · '+t('q'+idea),...t('form').split('\n')].filter(Boolean).join('\r\n\r\n');
  $('#compose').href='mailto:jisu.selam@adler.cx?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
format.addEventListener('change',makeEmail);
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-inquire]');
  if(!b)return;
  idea=b.dataset.idea;
  format.value=b.dataset.pack??'';
  chosen.hidden=idea==null;
  chosen.textContent=idea==null?'':t('deal')+' · '+t('q'+idea);
  $('.response').textContent='';
  makeEmail();
  reach.showModal();
  reach.scrollTop=0;
});
$('#viewStats').onclick=()=>{
  details.showModal();
  details.scrollTop=0;
  $('.scrolltable').scrollTop=0;
};
all('dialog').forEach(d=>{
  d.querySelector('[data-close]').onclick=()=>d.close();
  d.addEventListener('click',e=>{let r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()})
});
let copyAttempt=0;
reach.addEventListener('close',()=>++copyAttempt);
$('#copy').onclick=async()=>{
  const attempt=++copyAttempt;
  const address=$('.address'), status=$('.response');
  const range=document.createRange(), selection=window.getSelection();
  range.selectNodeContents(address);
  selection.removeAllRanges();
  selection.addRange(range);
  status.textContent='';
  const fallback=()=>{
    if(reach.open && attempt===copyAttempt)status.textContent=t('fail');
  };
  const timer=setTimeout(fallback,1100);
  try{
    await navigator.clipboard.writeText(address.textContent);
  }catch{
    fallback();
    return;
  }finally{
    clearTimeout(timer);
  }
  if(reach.open && attempt===copyAttempt){
    if(selection.containsNode(address,true))selection.removeAllRanges();
    status.textContent=t('success');
  }
};
all('img').forEach(img=>{
  if(img.complete && !img.naturalWidth)img.hidden=true;
  img.addEventListener('error',()=>{img.hidden=true});
});
$('#gallery').addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.hidden=true},true);
render();
