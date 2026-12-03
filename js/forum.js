// Forum with localStorage persistence
const CATEGORIES = {
  introductions: { name: "Introductions", desc: "Introduce yourself and share your journey" },
  technique: { name: "Technique Problems & Solutions", desc: "Discuss positions, problems, and fixes" },
  training: { name: "Training & Progress", desc: "What you're working on and improvements" },
  videos: { name: "Videos & Links", desc: "Share and discuss training videos and resources" },
  general: { name: "General", desc: "Everything else related to the art" }
};

let posts = JSON.parse(localStorage.getItem('lucaForumPosts')) || [];
let currentThreadId = null;


function renderVideo(url) {
  if (!url) return '';
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    let id = url.includes('youtu.be') ? url.split('/').pop().split('?')[0] : (url.split('v=')[1] || '').split('&')[0];
    if (id) return `<div style="position:relative; padding-bottom:56.25%; height:0; margin-top:15px;"><iframe src="https://www.youtube.com/embed/${id}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allowfullscreen></iframe></div>`;
  }
  return `<p style="margin-top:10px;"><a href="${url}" target="_blank" style="color:#000; text-decoration:underline;">▶ Watch video</a></p>`;
}

function savePosts() {
  localStorage.setItem('lucaForumPosts', JSON.stringify(posts));
}

function initSamplePosts() {
  if (posts.length === 0) {
    posts = [
      {
        id: 1,
        category: "introductions",
        author: "Alex M.",
        title: "Best way to defend the knee cut as a white belt?",
        content: "I've been getting knee cut passed a lot in class. Any fundamental details or frames I should focus on first?",
        date: "2026-11-20",
        replies: [
          { author: "Luca Ramaci", content: "Start with the hip escape timing and the near-side frame on the shoulder. Don't let the knee get past your hip. Drill the knee cut defense from closed guard 50 times before worrying about advanced options.", date: "2026-11-21" }
        ]
      },
      {
        id: 2,
        category: "technique",
        author: "Sarah K.",
        title: "De La Riva to berimbolo connection",
        content: "Working on connecting DLR to the berimbolo more consistently. What are the key grips and weight shifts Luca emphasizes?",
        date: "2026-11-18",
        replies: []
      },
      {
        id: 3,
        category: "training",
        author: "Mike T.",
        title: "First competition coming up — any advice?",
        content: "Purple belt, first IBJJF open in 3 weeks. Nervous but excited. What should I focus on in the final weeks?",
        date: "2026-11-15",
        replies: [
          { author: "Luca Ramaci", content: "Focus on your A-game positions. Don't try to learn new things now. Visualize your matches and stay consistent with your warm-up routine. You've got this.", date: "2026-11-16" }
        ]
      }
    ];
    savePosts();
  }
}

// Rest of forum.js logic continues as before...
initSamplePosts();

function renderCategories() {
  const container = document.getElementById('categories');
  if (!container) return;
  container.innerHTML = '';

  Object.keys(CATEGORIES).forEach(key => {
    const catPosts = posts.filter(p => p.category === key);
    const div = document.createElement('div');
    div.className = 'category';
    div.innerHTML = `
      <div class="category-header" data-cat="${key}">
        <div>
          <h3>${CATEGORIES[key].name}</h3>
          <small style="opacity:0.7">${CATEGORIES[key].desc}</small>
        </div>
        <span>${catPosts.length} threads</span>
      </div>
      <div class="posts" id="posts-${key}">
        ${catPosts.slice().reverse().map(p => `
          <div class="post-item" data-id="${p.id}">
            <div>
              <div class="post-title">${p.title}</div>
              <div class="post-meta">by ${p.author} · ${p.date} · ${p.replies.length} replies</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    container.appendChild(div);
  });

  document.querySelectorAll('.post-item').forEach(item => {
    item.addEventListener('click', () => openThread(parseInt(item.dataset.id)));
  });
}

function openThread(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  currentThreadId = id;

  document.getElementById('forumList').classList.add('hidden');
  document.getElementById('threadView').classList.add('active');

  const content = document.getElementById('threadContent');
  content.innerHTML = `
    <h2 style="font-weight:400; margin-bottom:10px;">${post.title}</h2>
    <div class="post-meta" style="margin-bottom:20px;">Posted by <strong>${post.author}</strong> on ${post.date}</div>
    <div style="background:#f8f8f8; padding:25px; margin-bottom:30px; line-height:1.7;">${post.content}${post.video ? renderVideo(post.video) : ""}</div>
    
    <h3 style="font-weight:500; margin-bottom:15px;">Replies (${post.replies.length})</h3>
    <div class="replies" id="repliesList">
      ${post.replies.map(r => `
        <div class="reply">
          <div class="reply-author">${r.author}</div>
          <div class="reply-time">${r.date}</div>
          <div style="margin-top:8px;">${r.content}</div>
        </div>
      `).join('')}
    </div>

    <div class="reply-form">
      <h4 style="margin-bottom:10px;">Reply</h4>
      <input type="text" id="replyAuthor" placeholder="Your Name">
      <textarea id="replyContent" placeholder="Write your reply..."></textarea>
      <button class="btn btn-filled" id="submitReply">Post Reply</button>
    </div>
  `;

  document.getElementById('submitReply').addEventListener('click', () => {
    const author = document.getElementById('replyAuthor').value.trim() || 'Anonymous';
    const replyContent = document.getElementById('replyContent').value.trim();
    if (!replyContent) return;
    post.replies.push({ author, content: replyContent, date: new Date().toISOString().split('T')[0] });
    savePosts();
    openThread(id);
  });
}

function showForumList() {
  document.getElementById('forumList').classList.remove('hidden');
  document.getElementById('threadView').classList.remove('active');
  currentThreadId = null;
  renderCategories();
}

document.addEventListener('DOMContentLoaded', () => {
  initSamplePosts();
  renderCategories();

  const newPostBtn = document.getElementById('newPostBtn');
  const cancelPost = document.getElementById('cancelPost');
  const newPostForm = document.getElementById('newPostForm');
  const submitPost = document.getElementById('submitPost');
  const backBtn = document.getElementById('backBtn');

  if (newPostBtn) newPostBtn.addEventListener('click', () => { newPostForm.style.display = 'block'; });
  if (cancelPost) cancelPost.addEventListener('click', () => { newPostForm.style.display = 'none'; });
  if (backBtn) backBtn.addEventListener('click', showForumList);

  if (submitPost) submitPost.addEventListener('click', () => {
    const author = document.getElementById('postAuthor').value.trim() || 'Anonymous';
    const title = document.getElementById('postTitle').value.trim();
    const category = document.getElementById('postCategory').value;
    const content = document.getElementById('postContent').value.trim();
    if (!title || !content) return alert('Please fill title and content');
    const video = document.getElementById("postVideo") ? document.getElementById("postVideo").value.trim() : "";
    posts.push({
      video, id: Date.now(), category, author, title, content, date: new Date().toISOString().split('T')[0], replies: [] });
    savePosts();
    newPostForm.style.display = 'none';
    document.getElementById('postTitle').value = '';
    document.getElementById('postContent').value = '';
    if (document.getElementById('postVideo')) document.getElementById('postVideo').value = '';
    renderCategories();
  });
});