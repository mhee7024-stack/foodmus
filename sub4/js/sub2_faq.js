// JavaScript Document

 $(document).ready(function () {
	var article = $('.faq .article'); //모든질문 리스트(li)
	//article.find('.a').slideUp(100);//모든 답변을 닫아라 
	
	$('.faq .article .trigger').click(function(){  
        //각각의 질문을 클릭하면
        var myArticle = $(this).parents('.article'); 
            //클릭한 질문에 해당하는 li(리스트)
        if(myArticle.hasClass('hide')){
            //클릭한 해당 질문(li)의 답변이 닫혀있냐
            article.find('.a').slideUp(200);
            //모근 리스트의 답을 모두 닫아라
            article.removeClass('show').addClass('hide'); 
            //모든 리스트의 show->hide로 바꿔라
            myArticle.removeClass('hide').addClass('show');  
            myArticle.find('.a').slideDown(200);  
         } else {  //클릭한 해당 질문(li)의 답변이 열려있냐(show)
           myArticle.removeClass('show').addClass('hide');  
           myArticle.find('.a').slideUp(200);  
        }  
  }); 
     
     //모두여닫기 처리 코드
     $('.all').toggle(function(){ 
	    article.find('.a').slideDown(200);
	    article.removeClass('hide').addClass('show');
         $(this).text('모두닫기▲');
         $(this).css('color','64a831');
	},function(){ 
	    article.find('.a').slideUp(200);
	    article.removeClass('show').addClass('hide');
         $(this).text('모두열기▼');
         $(this).css('color','64a831');
	});
     
     
}); 