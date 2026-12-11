$(document).ready(function() {
   
 	
   $(".btn").click(function() { //메뉴버튼 클릭시
       
       var documentHeight =  $(document).height();
       //실제 페이지의 높이 = $(document).height();
       $(".box").css('height',documentHeight);
       $("#gnb").css('height',documentHeight);
       //반투명박스와 네비의 높이를 실제 페이지의 높이로 바꾸어라   

       $("#gnb").animate({right:0,opacity:1}, 'slow');
       $(".box").show();
   });
   
   $(".box,.mclose").click(function() { //닫기버튼 클릭시
     $("#gnb").animate({right:'-100%',opacity:0}, 'fast');
     $(".box").hide();
   });
     
    //2depth 메뉴 교대로 열기 처리 
    $('#gnb .depth1 a').click(function(){
        $('#gnb .depth1 ul').hide();//모근 서브를 닫고
        $(this).next('ul').slideDown('slow');//클릭한 자신의 서브만 여세요
    });    
   
  });