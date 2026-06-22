// ===== Drawer =====
function openDrawer() {
    document.getElementById('leftDrawer').classList.add('open');
    document.getElementById('overlay').classList.add('open');
  }
  
  function closeDrawer() {
    document.getElementById('leftDrawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('open');
  }
  
  // ===== Toast =====
  let toastTimer;
  
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1500);
  }
  
  // ===== Tab switching =====
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      showToast(tab.textContent.trim());
    });
  });
  
  // ===== Follow button toggle =====
  function toggleFollow(btn) {
    if (btn.classList.contains('following')) {
      btn.classList.remove('following');
      btn.textContent = 'Follow';
      showToast('Unfollowed');
    } else {
      btn.classList.add('following');
      btn.textContent = 'Following';
      showToast('Following');
    }
  }
  
  // ===== Article meta-left icons (star/clap/comment/repost) =====
  document.querySelectorAll('.meta-left .meta-icon').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = el.textContent.trim();
      if (text.startsWith('\u270A') || text.includes('K') || /^\u270A?\s*\d/.test(text)) {
        // generic toggle highlight
      }
      el.classList.toggle('active');
      if (el.textContent.includes('\u{1F441}') || el.textContent.match(/[\u{1F441}]/u)) {
        showToast('Clapped');
      } else if (el.textContent.match(/[\u{1F4AC}]/u)) {
        showToast('Comments');
      } else if (el.textContent.match(/[\u{1F501}]/u)) {
        showToast('Reposted');
      } else {
        showToast('Highlighted');
      }
    });
  });
  
  // ===== Article action icons: dislike, bookmark, more menu =====
  document.querySelectorAll('.meta-actions .icon-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const symbol = el.textContent.trim();
      if (symbol === '\u{1F44E}') {
        el.classList.toggle('active');
        el.classList.toggle('dislike');
        showToast(el.classList.contains('active') ? 'Marked as not interested' : 'Removed');
      } else if (symbol === '\u{1F516}') {
        el.classList.toggle('active');
        showToast(el.classList.contains('active') ? 'Saved to reading list' : 'Removed from reading list');
      } else if (symbol === '\u22EF') {
        showToast('More options');
      }
    });
  });
  
  // ===== Sidebar: See full list / See more topics / See more suggestions =====
  document.querySelectorAll('.see-full-list, .see-more-topics, .see-suggestions').forEach(el => {
    el.addEventListener('click', () => showToast(el.textContent.trim()));
  });
  
  // ===== Sidebar: topic chips =====
  document.querySelectorAll('.topic-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      if (chip.classList.contains('active')) {
        chip.style.background = '#e8e8e8';
        showToast('Following ' + chip.textContent.replace('+', '').trim());
      } else {
        chip.style.background = '';
        showToast('Unfollowed ' + chip.textContent.replace('+', '').trim());
      }
    });
  });
  
  // ===== Staff picks click =====
  document.querySelectorAll('.staff-pick-title').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => showToast('Opening article'));
  });
  
  // ===== Article titles click =====
  document.querySelectorAll('.article-title').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => showToast('Opening article'));
  });
  
  // ===== Article thumbnails click =====
  document.querySelectorAll('.article-thumb').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => showToast('Opening article'));
  });