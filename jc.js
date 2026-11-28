// عند الضغط على "دخول" تختفي صفحة الترحيب وتظهر صفحة الاختيار
document.getElementById('start').addEventListener('click', function () {
  document.getElementById('welcome').classList.remove('on');
  document.getElementById('apps').classList.add('on');
});
