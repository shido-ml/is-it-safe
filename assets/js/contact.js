(function(){
  const form = document.querySelector('#contactForm');
  const msg = document.querySelector('#message');
  const count = document.querySelector('#count');
  const agree = document.querySelector('#agree');
  const toast = document.querySelector('#formToast');

  function showToast(text){
    if(!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.hidden = true; }, 3200);
  }

  function updateCount(){
    if(!msg || !count) return;
    const n = (msg.value || '').length;
    count.textContent = String(n);
    if(n > 1200){
      count.parentElement && (count.parentElement.style.color = 'rgba(220,38,38,.95)');
    }else{
      count.parentElement && (count.parentElement.style.color = '');
    }
  }

  msg?.addEventListener('input', updateCount);
  updateCount();

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    if(!agree?.checked){
      showToast('送信前に「同意します」にチェックしてね。');
      agree?.focus();
      return;
    }
    if(msg && (msg.value || '').trim().length < 10){
      showToast('内容が短すぎるかも。状況をもう少しだけ書いてね。');
      msg?.focus();
      return;
    }
    if(msg && (msg.value || '').length > 1200){
      showToast('内容が長すぎるかも（1200文字まで）。少し短くしてね。');
      msg?.focus();
      return;
    }

    // Safety: form action is "#" in the template
    showToast('現在は送信機能が準備中です。公開時に送信先（Formspree等）を設定してください。');
  });
})();
