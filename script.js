const reels = [
  {
    username: "tech_guru",
    likeCount: 15420,
    isLiked: false,
    commentCount: 320,
    caption:
      "Latest insights on artificial intelligence and upcoming tech innovations.",
    video: "./reels/1.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/32.jpg",
    shareCount: 240,
    isFollowed: true,
  },
  {
    username: "fitness_freak",
    likeCount: 8450,
    isLiked: true,
    commentCount: 110,
    caption:
      "Early morning fitness routine to boost productivity and strength.",
    video: "./reels/2.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/45.jpg",
    shareCount: 90,
    isFollowed: false,
  },
  {
    username: "travel_vibes",
    likeCount: 30450,
    isLiked: false,
    commentCount: 890,
    caption:
      "A peaceful view from the mountains during my recent travel journey.",
    video: "./reels/3.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/15.jpg",
    shareCount: 1200,
    isFollowed: true,
  },
  {
    username: "foodie_world",
    likeCount: 16780,
    isLiked: true,
    commentCount: 310,
    caption: "Serving freshly prepared paneer tikka with authentic spices.",
    video: "./reels/4.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/29.jpg",
    shareCount: 210,
    isFollowed: false,
  },
  {
    username: "coding_hub",
    likeCount: 9500,
    isLiked: false,
    commentCount: 150,
    caption:
      "JavaScript tips and tricks for writing cleaner and optimized code.",
    video: "./reels/5.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/18.jpg",
    shareCount: 115,
    isFollowed: true,
  },
  {
    username: "dance_vibes",
    likeCount: 50210,
    isLiked: true,
    commentCount: 1900,
    caption: "Choreography session highlights from the weekend practice.",
    video: "./reels/6.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/12.jpg",
    shareCount: 1500,
    isFollowed: false,
  },
  {
    username: "memes_daily",
    likeCount: 78560,
    isLiked: true,
    commentCount: 5400,
    caption: "Fresh humorous content for your entertainment.",
    video: "./reels/7.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/47.jpg",
    shareCount: 3900,
    isFollowed: true,
  },
  {
    username: "art_studio",
    likeCount: 12890,
    isLiked: false,
    commentCount: 450,
    caption: "Creating an original sketch inspired by minimalistic art style.",
    video: "./reels/8.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/35.jpg",
    shareCount: 300,
    isFollowed: false,
  },
  {
    username: "pet_lovers",
    likeCount: 45800,
    isLiked: true,
    commentCount: 2300,
    caption: "Moments with a playful puppy captured during an evening walk.",
    video: "./reels/9.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/23.jpg",
    shareCount: 1800,
    isFollowed: true,
  },
  {
    username: "fashion_trendz",
    likeCount: 22090,
    isLiked: false,
    commentCount: 670,
    caption: "Winter fashion collection featuring modern streetwear.",
    video: "./reels/10.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/50.jpg",
    shareCount: 480,
    isFollowed: false,
  },
];

let sum = "";
reels.forEach(function (elem) {
  sum =
    sum +
    `                     <div class="reel">
                    <video autoplay loop muted src="${elem.video}"></video>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}"
                                alt="">
                            <h4>${elem.username}</h4>
                            <button>${
                              elem.isFollowed ? "Unfollow" : "Follow"
                            }</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div class="like">
                            <h4 class="like-icon icon">${
                              elem.isLiked
                                ? '<i class="ri-heart-3-fill" style=color:crimson></i>'
                                : '<i class="ri-heart-3-line"></i>'
                            }</h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon icon"><i class="ri-share-forward-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
                        </div>
                    </div>

                </div>           `;
});

let allReels = document.querySelector(".all-reels");

allReels.innerHTML = sum;
