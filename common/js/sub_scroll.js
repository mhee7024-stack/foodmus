/* 헤더 스크롤 처리 */
    $(document).ready(function () {
        
     
         //스크롤의 좌표가 변하면.. 스크롤 이벤트
        $(window).on('scroll',function(){
            var scroll = $(window).scrollTop();
            //스크롤top의 좌표를 담는다

            //$('.text').text(scroll);
            //스크롤 좌표의 값을 찍는다.
            
            if(scroll>200){ 
               
                $('#headerArea').css('border-bottom', '1px solid #ccc');
                
            }else{
               
                $('#headerArea').css('border-bottom', 'none');
            }

        });


    });



