$(document).ready(function () {
        
       $('.contentArea .box:eq(0)').addClass('boxMove');
        //첫번째 내용글 애니메이션 처리

         //스크롤의 좌표가 변하면.. 스크롤 이벤트
        $(window).on('scroll',function(){
            var scroll = $(window).scrollTop();
            //스크롤top의 좌표를 담는다

            //$('.text').text(scroll);
            //스크롤 좌표의 값을 찍는다.
            
             //스크롤의 거리의 범위를 처리
            if(scroll>=0 && scroll<600){
                $('.contentArea .box:eq(0)').addClass('boxMove');
                //첫번째 내용 콘텐츠 애니메이
                
            }else if(scroll>=600 && scroll<1000){
                $('.contentArea .box:eq(1)').addClass('boxMove');
                //두번째 내용 콘텐츠 애니메이
            }
            
        });


    });