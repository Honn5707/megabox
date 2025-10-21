let movies = [
    {id:0, name:'극장판 주술회전: 회옥/옥절', rank: 9.5, info: ` 2006년 봄, 
                                                                주술고등전문학교 시절의 고죠 사토루와 게토 스구루. 텐겐으로부터 의뢰가 도착한다.
                                                                <br><br>두 사람은 주술계 존속을 위한 호위 임무에 나서지만
                                                                <br><br>후시구로라 불리는 ‘주술사 킬러’가 암살을 노리고 나타난다.`
     ,video_url: 'movie_video/promotion_video_0.mp4'},
    {id:1, name:'극장판 체인소 맨: 레제편', rank: 9.2, info: `데블 헌터로 일하는 소년 ‘덴지’는 조직의 배신으로 죽음에 내몰린 순간
                                                            <br><br전기톱 악마견 ‘포치타’와의 계약으로 하나로 합쳐져
                                                            <br><br>누구도 막을 수 없는 존재 ‘체인소 맨’으로 다시 태어난다.`
     ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'},
    {id:2, name:'어쩔수가없다', rank: 9.3, info: `아내 ‘미리’(손예진), 두 아이, 반려견들과 함께 행복한 일상을 보내던 만수는
                                                  <br><br회사로부터 돌연 해고 통보를 받는다.
                                                  <br><br>“나를 위한 자리가 없다면, 내가 만들어서라도 취업에 성공하겠다.”`
     ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'},
    {id:3, name:'웨폰', rank: 8.5, info: `어느 마을 학교의 같은 반 학생 17명이 등교하지 않는다.
                                          <br><br>그날 새벽 2시 17분, 잠에서 깬 아이들이 어둠 속으로 달려가 돌아오지 않았기 때문이다.`
    ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'},
    {id:4, name:'투모로우바이투게더 브이알 콘서트', rank: 8.7, info: `골든아워로 물든 캠퍼스 광장.
                                                                    <br><br>MOA라는 이름이 새겨진 라커의 문이 열리는 순간,
                                                                    <br><br>심장을 명중하는 특별한 만남이 다시 시작된다!`
    ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'},
    {id:5, name:'보스', rank: 7.5, info: `보스 후보1. 조직이 아닌 중식당 미미루로 전국구 평정을 꿈꾸는 순태
                                         <br><br>보스 후보2. 운명처럼 만난 탱고에 인생을 건, 차기 보스 유력자 ‘강표’
                                         <br><br>보스 후보3. 그 누구도 보스감이라 생각하지 않는, 보스 부적격자 ‘판호’`
    ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'},
    {id:6, name:'극장판 귀멸의 칼날: 무한성편', rank: 9.1, info: `탄지로 일행이 떨어진 곳
                                                                <br><br> 그곳은 혈귀의 본거지 《무한성》─
                                                                 <br><br>“귀살대”와 “혈귀”의 최종 결전의 포문이 열린다.`
    ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'},
    {id:7, name:'퍼스트 라이드', rank: 8.8, info: `10월, 뭉치면 더 웃기는 놈들의 대환장 코미디가 온다!<br><br>어린 시절부터 한 몸처럼 붙어 다닌 24년 지기 사총사,`
    ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'
    },
    {id:8, name:'마작', rank: 7.8, info: `급격한 경제 성장을 이루며 전 세계의 돈이 모이는 1990년대 타이베이,
                                            <br><br>네 청년 홍어, 소부처, 홍콩 그리고 룬룬은 모든 것을 함께 나눈다는 약속을 하며
                                            <br><br>청년 갱단을 조직해 한 집에서 살아간다.`
    ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'},
    {id:9, name:'나쁜계집애: 달려라 하니', rank: 9.1, info: '최강의 두 사람, 다시는 돌아갈 수 없는 푸른 봄'
    ,video_url: 'https://s3550.smartucc.kr/encodeFile/3550/2025/09/12/ce26edf380109414d69e02e24fabaf8f_W.mp4'
    }
];
let slideInterval;
let promotion_sildeInterval;
let isRunning = false; // 슬라이더 상태 관리
let slide_count = 0;
let slide_play = 0;
let box_office_movie = document.querySelector('.box_office_movie');
let section = document.querySelector('section')
let movie_info = document.querySelector('.movie_info');
let nav_info = document.querySelector('.nav_info')
let navs = document.querySelectorAll('.main_nav a')
let promotion_text =  document.querySelector('.promotion_main_left .left .top')
let promotion_slideBar =  document.querySelectorAll('.promotion_main_left .left .bottom button.slide')
let promotion_slideControl =  document.querySelectorAll('.promotion_main_left .left .bottom a.slide')
let promotion_slideNumber =  document.querySelector('.promotion_main_left .left .bottom p.slide')
let promotion_image =  document.querySelector('.promotion_main_left .right')
let info_image =  document.querySelectorAll('section.section3 .middle a img')
let notice = document.querySelector('section.section3 .bottom > div a')
let notice_date = document.querySelector('section.section3 .bottom > div p')

let slideindex=0; // 슬라이더 번호
promotion_image.style.transition = '1s'
 promotion_image.style.right= '20px'
promotion_text.style.transition = '1s'
promotion_text.style.transform = 'translateY(-85px)'
let slide_second = 0;
let speed = 2;
// 영화 목록 표시
let movie_res_div = '';



    for(let i=0; i<movies.length; i++){
        movie_res_div += `
        <div class = 'poster'>
        <div>
        <div class = 'info_modal'></div>

        </div>
        <a>${i+1}</a>
        <img src = 'img/poster/movie_poster_${i}.jpg'>
        
        <button>예매</button>
        </div>`;
    }
     movie_res_div += ' '

box_office_movie.innerHTML = movie_res_div;
let movie_div_doc = document.querySelectorAll('.box_office_movie div.poster');
let movie_modal_doc = document.querySelectorAll('section.section1 .box_office .box_office_movie div.poster > div');


// 최초 1번 실행

for(let i =0; i < navs.length; i++){
    navs[i].addEventListener('mouseover', () =>{
        nav_info.innerHTML = i == 0 ? `<a>전체 영화</a>`: i== 1 ? `<a>빠른예매</a> <a>상영시간표</a> <a> 더 부티크 프라이빗 예매 </a>` : i==2 ? `<a>전체극장</a> <a>특별관</a>`: '' 
        nav_info.style.display = 'block';
    })
    section.addEventListener('mouseover', () =>{
        nav_info.style.display = 'none';
    })
    
}

 movie_info.innerHTML = `<div style = 'background: linear-gradient(to left, rgba(${(0*40)%255}, ${(0*70)%255}, ${(0*100)%255}, 0.4),
         rgba(0, 0, 0, 0.3));'><h1>${movies[0].name}</h1><br><p>${movies[0].info}</p> 
         <h3>관람평:<span>${movies[0].rank}</span></h3> </div>
         <video src="movie_video/promotion_video_${0}.mp4" autoplay loop></video>`;

box_office_movie.addEventListener('mouseover', ()=>{
     speed = 0.7;
     
    })
box_office_movie.addEventListener('mouseout', ()=>{
    speed = 2;
    if(isRunning==false){movie_slide()}
})
for (let i = 0; i < movie_div_doc.length; i++){
    movie_div_doc[i].addEventListener('mouseover',()=>{
        movie_modal_doc[i].style.display = 'block'
        movie_modal_doc[i].style.display = 'block'

        movie_info.style.display = 'block'
        if( slide_play != i){                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
        movie_info.innerHTML = `<div style = 'background: linear-gradient(to left, rgba(${(i*40)%255}, ${(i*70)%255}, ${(i*100)%255}, 0.4),
         rgba(0, 0, 0, 0.3));'><h1>${movies[i].name}</h1><br><p>${movies[i].info}</p> 
         <h3>관람평:<span>${movies[i].rank}</span></h3> </div>
         <video src="movie_video/promotion_video_${i}.mp4" autoplay loop></video>`;
         slide_play = i;
         }
    })
    movie_div_doc[i].addEventListener('mouseout',()=>{
        movie_modal_doc[i].style.display = 'none'
    })
    movie_div_doc[i].addEventListener('click',()=>{
        
        isRunning=false;
        clearInterval(slideInterval);
    })}
     promotion_slideBar[0].style.backgroundColor = 'rgba(98, 0, 255, 1)'
     promotion_slideNumber.innerHTML = `${slideindex+1}/${promotion_slideBar.length}`   
// 슬라이드 실행
function movie_slide() {
    
    slideInterval = setInterval(()=> {


        slide_second -= speed;
        for (let i = 0; i < movie_div_doc.length; i++) {
            if(slide_second > 0) movie_div_doc[i].style.transform = `translateX(${slide_second+10}px)`;
            else movie_div_doc[i].style.transform = `translateX(${slide_second}px)`;
                        }
        
        if(slide_second < -2800){
            
            slide_second = 1100;
            for(let i = 0; i<10; i++){
                
            }
        };

    }, 10)
    isRunning = true
}

function promotion_slide(){
    
   

    promotion_sildeInterval = setInterval(promotion_content,3000,1)
}

function promotion_content(type){
    promotion_image.style.opacity = '0';
    promotion_image.style.transition = '0s'
    promotion_image.style.right= '20px'
    promotion_text.style.transition = '0s'
    promotion_text.style.opacity = '0';
    promotion_text.style.transform = 'translateY(0)'
     setTimeout(() => {
    if(type) slideindex = (slideindex+1)%6;
    else if(type == false) slideindex = slideindex > 0 ? (slideindex-1)%6 : 0
    for(let j =0; j < promotion_slideBar.length; j++){
        promotion_slideBar[j].style.backgroundColor = (slideindex)==j ? 'rgba(98, 0, 255, 1)' : 'rgb(233, 233, 233)'
        }
    promotion_text.style.opacity = '1';
    promotion_image.style.opacity = '1';
    promotion_image.style.transition = '1s'
    promotion_image.style.right = '90px'

    promotion_text.style.transition = '0.7s'
    promotion_text.style.transform = 'translateY(-80px)'

    promotion_text.style.backgroundImage = `url('img/promotion_text_${slideindex}.jpg')`;
    promotion_image.style.backgroundImage = `url('img/promotion_image_${slideindex}.jpg')`;
    promotion_slideNumber.innerHTML = `${slideindex+1}/${promotion_slideBar.length}`
        
    }, 100)
}
function slideControl(index){
        clearInterval(promotion_sildeInterval)
    switch(index){
        case 'Left':
            promotion_content(0) 
            promotion_slide()
             break;
        case 'Right':
            promotion_content(1)
            promotion_slide()
            break;
        case 'Stop':    
            clearInterval(promotion_sildeInterval)
            break;
    }
}

for(let i =0; i<info_image.length; i++){
    info_image[i].addEventListener('mouseover',()=>{
        console.log(i)
        info_image[i].style.transform = 'translateY(-125px)'
    })  
    info_image[i].addEventListener('mouseout',()=>{
        console.log(i)
        info_image[i].style.transform = 'translateY(0)'
    })  
}

setInterval(()=>{
    notice.innerHTML = notice.innerHTML == '<span>[화곡]</span> [화곡] 상영관 리뉴얼 (리클라이너) 공사안내 (10/20 ~)' ? '<span>[군자]</span> [군자] 10/27(월) 현장 서비스 이용 불가 안내' : '<span>[화곡]</span> [화곡] 상영관 리뉴얼 (리클라이너) 공사안내 (10/20 ~)'
    notice_date.innerHTML = notice_date.innerHTML == '2025.10.12' ? '2025.9.3':'2025.10.12'
}, 3000)
promotion_slide()
movie_slide()






// nav 좌측 메뉴 모달
// SITEMAP 버튼
let sitemapBtn = document.querySelector('.sitemapBtn');
// SITEMAP 모달
let sitemapModal = document.querySelector('.modal');
// 검색 버튼
let searchBtn = document.querySelector('.searchBtn');
// 검색 모달
let searchModal = document.querySelector('.search_modal');

// SITEMAP 버튼 클릭
sitemapBtn.addEventListener('click', () => {
    let btnActive = sitemapBtn.classList.toggle('active');
    sitemapModal.classList.toggle('active', btnActive);

    // SITEMAP 열릴 때 검색 모달 닫기
    if (btnActive) {
        searchBtn.classList.remove('active');
        searchModal.classList.remove('active');
    }
});

// 검색 버튼 클릭
searchBtn.addEventListener('click', () => {
    let btnActive = searchBtn.classList.toggle('active');
    searchModal.classList.toggle('active', btnActive);

    // 검색 열릴 때 SITEMAP 모달 닫기
    if (btnActive) {
        sitemapBtn.classList.remove('active');
        sitemapModal.classList.remove('active');
    }
})
// 검색모달 안 - 예매율순, 메가박스 관객순
let rankTabs = document.querySelectorAll('.rank_tab');
let rankPanels = document.querySelectorAll('.rank_panel');

rankTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // 모든 탭/패널 초기화
    rankTabs.forEach(t => t.classList.remove('active'));
    rankPanels.forEach(p => p.classList.remove('active'));

    // 현재 탭 활성화
    tab.classList.add('active');
    let targetId = tab.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  })
})

// 포스터 이미지 마우스오버
document.querySelectorAll('.rank_item').forEach(item => {
    // 현재 패널의 포스터 이미지
    let poster = item.querySelector('img');
    // 영화 제목 리스트
    let titles = item.querySelectorAll('li a');
    // 마지막 본 포스터 기억
    // let lastPoster = poster.src;

  // 영화 제목과 포스터 경로
  let posterImg = {
    '극장판 체인소 맨:레제편': 'img/rBGmxIIt5wLgjk1nEQr84Crh2Fvxhn4o_316.jpg',
    '보스': 'img/pA2JOhoGAwagQk8O7qmng8TfLEJqGH6k_316.jpg',
    '어쩔수가없다': 'img/FRNqKt4pbztmQXaLMu2ZIGP43ebJ9F8i_316.jpg',
    '투모로우바이투게더 브이알 콘서트:하트 어택': 'img/bmxMM15FzEffCjy5MJqNMGv1IjNKMIiT_316.jpg',
    '원 배틀 애프터 어나더': 'img/R33T0Ge5B0mf7snaCOz2JIfBpmPGke2c_316.jpg',
    'F1 더 무비': 'img/hWiZN7PP9G18jB18bS2BfyOTRDPpJH0m_316.jpg',
    '극장판 귀멸의 칼날:무한성편': 'img/GP7LkwFxSvP5uWfeV3MZLcoYGOSnXfbu_316.jpg',
    '좀비딸': 'img/GCFwvyXNbZTEogfoCW4TQNLiBNc5l6Hy_316.jpg',
    '진격의 거인 완결편 더 라스트 어택': 'img/t1aws8JYeDCKaCbRntA8oalmQ2UW33ua_316.jpg',
    '하얼빈': 'img/voFgSlrB9J2LLJqj7p6L6Zx03X3qFf6O_316.jpg'
  };

  // 영화 제목에  연결
  titles.forEach(title => {
    title.addEventListener('mouseover', () => {
        // 영화 제목 읽기
        let name = title.textContent.trim();
        for(let key in posterImg){
            if (name.includes(key)){
                // 이미지 변경
                poster.src = posterImg[key];
                // 마지막 본 포스터 저장
                // lastPoster = posterImg[key];
                break;
            }
        }
    });

    // 마우스를 떼도 마지막으로 이미지 그대로
  });
});