
const reels = [
  {
    isMuted: true,
    username: "fact_guru",
    likeCount: 1200,
    isLiked: false,
    commentCount: 85,
    caption: "What happend? ",
    video: "./videos/video1.mp4",
    userprofile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    shareCount: 40,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "flex_boy",
    likeCount: 5400,
    isLiked: true,
    commentCount: 210,
    caption: "Like it? ",
    video: "./videos/video2.mp4",
    userprofile: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    shareCount: 320,
    isFollowed: false
  },
  {
    isMuted: true,
    username: "sports_freak",
    likeCount: 980,
    isLiked: false,
    commentCount: 60,
    caption: "Ambassader of T20 WC 2026 ❤️",
    video: "./videos/video3.mp4",
    userprofile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 25,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "real_life",
    likeCount: 3400,
    isLiked: true,
    commentCount: 150,
    caption: "Let's do it 🔥",
    video: "./videos/video4.mp4",
    userprofile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    shareCount: 90,
    isFollowed: false
  },
  {
    isMuted: true,
    username: "motivation_daily",
    likeCount: 720,
    isLiked: false,
    commentCount: 40,
    caption: "#shorts ",
    video: "./videos/video5.mp4",
    userprofile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    shareCount: 15,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "motivational_speech",
    likeCount: 8000,
    isLiked: true,
    commentCount: 510,
    caption: "Sikho kuch 🔥",
    video: "./videos/video6.mp4",
    userprofile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 600,
    isFollowed: false
  },
  {
    isMuted: true,
    username: "inspiration_world",
    likeCount: 15000,
    isLiked: true,
    commentCount: 900,
    caption: "#realinspiration❤️",
    video: "./videos/video7.mp4",
    userprofile: "https://images.unsplash.com/photo-1548142813-c348350df52b",
    shareCount: 850,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "wow",
    likeCount: 2300,
    isLiked: false,
    commentCount: 110,
    caption: "Kya ye rington thumara phone ka? ",
    video: "./videos/video8.mp4",
    userprofile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 70,
    isFollowed: false
  },
  {
    isMuted: true,
    username: "vk_love",
    likeCount: 4200,
    isLiked: true,
    commentCount: 300,
    caption: "Life lessons from kohli 🔥",
    video: "./videos/video9.mp4",
    userprofile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    shareCount: 150,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "premanandaji_maharaj",
    likeCount: 600,
    isLiked: false,
    commentCount: 20,
    caption: "Believe in yourself ✨",
    video: "./videos/video10.mp4",
    userprofile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    shareCount: 10,
    isFollowed: false
  }
];

// Variable for Sound Logic
let isGlobalMuted = true;

var allReels = document.querySelector('.all-reels');

// Observer (Scroll Play/Pause)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target.querySelector('video');
        if (entry.isIntersecting) {
            video.play();
        } else {
            video.pause();
        }
    });
}, { threshold: 0.6 });

function addData() {
    // --- STEP 1: Save Current Time of all videos ---
    const oldVideos = document.querySelectorAll('.reel video');
    const timeMap = {}; // Ek object banaya time save karne ke liye
    oldVideos.forEach((video, index) => {
        timeMap[index] = video.currentTime; // Har video ka time index ke hisaab se save kiya
    });

    var sum = '';
    reels.forEach(function (elem, idx) {
        sum = sum + `<div class="reel">
            <video loop ${isGlobalMuted ? 'muted' : ''} src="${elem.video}"></video>
            
            <div class="mute" id=${idx} style="opacity: ${isGlobalMuted ? 1 : 0}">
                <i class="ri-volume-mute-fill"></i>
            </div>
            
            <div class="bottom">
                <div class="user">
                    <img src="${elem.userprofile}" alt="">
                    <h4>${elem.username}</h4>
                    <button id=${idx} class="follow">${elem.isFollowed ? 'Unfollow' : 'Follow'}</button>
                </div>
                <h3>${elem.caption}</h3>
            </div>
            <div class="right">
                <div id=${idx} class="like">
                    <h4 class="like-icon">${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
                    <h6>${elem.likeCount}</h6>
                </div>
                <div class="comment">
                    <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                    <h6>${elem.commentCount}</h6>
                </div>
                <div class="share">
                    <h4 class="share-icon"><i class="ri-share-forward-line"></i></h4>
                    <h6>${elem.shareCount}</h6>
                </div>
                <div class="menu">
                    <h4 class="menu-icon"><i class="ri-more-2-fill"></i></h4>
                </div>
            </div>
        </div>`
    })

    allReels.innerHTML = sum;

    // --- STEP 2: Restore Time to new videos ---
    const newVideos = document.querySelectorAll('.reel video');
    newVideos.forEach((video, index) => {
        if (timeMap[index]) {
            video.currentTime = timeMap[index]; // Purana time wapas set kar diya
        }
    });

    document.querySelectorAll('.reel').forEach(reel => observer.observe(reel));
}

addData();

allReels.addEventListener('click', function (dets) {
    
    // Video Click Logic
    if(dets.target.tagName == 'VIDEO'){
        if(isGlobalMuted){
            isGlobalMuted = false;
        } else {
            isGlobalMuted = true;
        }
        addData();
    }

    // Mute Button Logic
    if (dets.target.className == 'mute' || dets.target.parentElement.className == 'mute') {
        if(isGlobalMuted){
            isGlobalMuted = false;
        } else {
            isGlobalMuted = true;
        }
        addData();
    }

    // Like Logic
    if (dets.target.className == 'like' || dets.target.parentElement.className == 'like') {
        let id = dets.target.id || dets.target.parentElement.id;
        if (!reels[id].isLiked) {
            reels[id].likeCount++;
            reels[id].isLiked = true;
        } else {
            reels[id].likeCount--;
            reels[id].isLiked = false;
        }
        addData();
    }

    // Follow Logic
    if (dets.target.className == 'follow') {
        if (!reels[dets.target.id].isFollowed) {
            reels[dets.target.id].isFollowed = true;
        } else {
            reels[dets.target.id].isFollowed = false;
        }
        addData();
    }
});