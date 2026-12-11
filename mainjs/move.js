// JavaScript Document

$(document).ready(function() {
  var timeonoff; //자동기능 구현
  var imageCount=4;  //이미지 개수 *** 
  var cnt=1;  //이미지 순서 1 2 3 4 5 4 3 2 1 2 3 4 5 ...
  var direct=1;  //1씩 증가(+1)/감소(-1)
  var position=0; //겔러리 무비의 left값 0 -1000 -2000 -3000 -4000
  var onoff=true; // true=>타이머 동작중 , false=>동작하지 않을때
  // 2026 반응형 보완: 슬라이드 한 장의 폭(넓은 화면 2000px, 좁은 화면은 화면 폭)
  function slideW(){ return $('.gallery ul li').first().width(); }
  $(window).on('resize', function(){ $('.gallery').stop().css('left', -(cnt-1)*slideW()); });
    
  $('.btn1').css('background','#64a831'); //1번째 버튼 불켜!! 
  $('.btn1').animate({'width':36},'fast');

 function moveg(){
      cnt+=direct;  //카운트가 1 2 3 4 5 4 3 2 1 2 3 4 5 ......
	     //각각의 카운트에 대한 left 좌표값을 처리
		position=-(cnt-1)*slideW();
                                                
	   for(var i=1;i<=imageCount;i++){ // i=>1 2 3 4 5
		  $('.btn'+i).css('background','#fff'); //모든 버튼에 불 다꺼!!
          $('.btn'+i).animate({'width':18},'fast');
	   }
	   $('.btn'+cnt).css('background','#64a831');//자기 버튼만 불켜~
       $('.btn'+cnt).animate({'width':36},'fast');                    
		$('.gallery').animate({left:position}, 'slow'); //겔러리 무비의 left값을 움직여라~
		if(cnt==imageCount)direct=-1;
        if(cnt==1)direct=1;
 }

  timeonoff= setInterval( moveg , 4000); //4초마다 자동기능 

  $('.mbutton').click(function(event){  //각각의 버튼을 클릭한다면...

	var $target=$(event.target); //$target == this =>실제 클릭한 버튼
	clearInterval(timeonoff);   //타이머를 중지!!

	for(var i=1;i<=imageCount;i++){
		$('.btn'+i).css('background','#fff'); //모든 버튼 불끈다
		$('.btn'+i).animate({'width':18},'fast');
	}

	if($target.is('.btn1')){  //첫번째 버튼을 클릭했다면...
    	   $('.gallery').animate({left:0}, 'slow');
                cnt=1;
                direct=1;
	}else if($target.is('.btn2')){ //두번째 버튼을 클릭했다면...
    	   $('.gallery').animate({left:-slideW()}, 'slow');
                cnt=2;
	}else if($target.is('.btn3')){ //세번째 버튼을 클릭했다면...
    	   $('.gallery').animate({left:-2*slideW()}, 'slow');
                cnt=3;
	}else if($target.is('.btn4')){  //네번째 버튼을 클릭했다면...
    	   $('.gallery').animate({left:-3*slideW()}, 'slow');
                cnt=4;
                direct=-1;
	}
    $('.btn'+cnt).css('background','#64a831'); //클릭한 버튼의 불켜
    $('.btn'+cnt).animate({'width':36},'fast');
    timeonoff= setInterval( moveg , 4000);  //타이머의 재 동작
      
    if(onoff==false){
		   onoff=true;
		   $('.ps').css('background','url(images/pause.png)');
     }  
  });
 
     //stop/play 버튼 클릭시 타이머 동작/중지
  $('.ps').click(function(){ 
       if(onoff==true){
	       clearInterval(timeonoff);   // stop버튼 클릭시
		   $(this).css('background','url(images/play.png)');
           onoff=false;   
	   }else{
		  timeonoff= setInterval( moveg , 4000); //play버튼 클릭시
		   $(this).css('background','url(images/pause.png)');
		   onoff=true; 
	   }
  });	
  
});




