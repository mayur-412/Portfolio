$(function(){
$(".menu-btn").on("click",function(){$(".nav-links").toggleClass("open");});
$(".nav-links a").on("click",function(){$(".nav-links").removeClass("open");});
function reveal(){$(".reveal").each(function(){if($(this).offset().top<$(window).scrollTop()+$(window).height()-50)$(this).addClass("show")})}
$(window).on("scroll load",reveal);reveal();
$(".filter").on("click",function(){let f=$(this).data("filter");$(".filter").removeClass("active");$(this).addClass("active");$(".project-card").each(function(){let show=f==="all"||$(this).data("type")===f;show?$(this).fadeIn(180):$(this).fadeOut(180)})});
$(".year").text(new Date().getFullYear());
$("#contactForm").on("submit",function(e){e.preventDefault();$("#formMessage").hide().text("Thanks! Your message was captured in this demo. Connect this form to your email service for live submissions.").fadeIn();this.reset()});
});