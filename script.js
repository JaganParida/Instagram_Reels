const reels = [
  {
    isMuted: true,
    username: "tech_guru",
    likeCount: 15420,
    isLiked: false,
    commentCount: 320,
    caption:
      "Latest insights on artificial intelligence and upcoming tech innovations.",
    video: "./reels/video1.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/32.jpg",
    shareCount: 240,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "fitness_freak",
    likeCount: 8450,
    isLiked: true,
    commentCount: 110,
    caption:
      "Early morning fitness routine to boost productivity and strength.",
    video: "./reels/video2.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/45.jpg",
    shareCount: 90,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "travel_vibes",
    likeCount: 30450,
    isLiked: false,
    commentCount: 890,
    caption:
      "A peaceful view from the mountains during my recent travel journey.",
    video: "./reels/video3.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/15.jpg",
    shareCount: 1200,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "foodie_world",
    likeCount: 16780,
    isLiked: true,
    commentCount: 310,
    caption: "Serving freshly prepared paneer tikka with authentic spices.",
    video: "./reels/video4.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/29.jpg",
    shareCount: 210,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "coding_hub",
    likeCount: 9500,
    isLiked: false,
    commentCount: 150,
    caption:
      "JavaScript tips and tricks for writing cleaner and optimized code.",
    video: "./reels/video5.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/18.jpg",
    shareCount: 115,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "dance_vibes",
    likeCount: 50210,
    isLiked: true,
    commentCount: 1900,
    caption: "Choreography session highlights from the weekend practice.",
    video: "./reels/video6.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/12.jpg",
    shareCount: 1500,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "memes_daily",
    likeCount: 78560,
    isLiked: true,
    commentCount: 5400,
    caption: "Fresh humorous content for your entertainment.",
    video: "./reels/video7.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/47.jpg",
    shareCount: 3900,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "art_studio",
    likeCount: 12890,
    isLiked: false,
    commentCount: 450,
    caption: "Creating an original sketch inspired by minimalistic art style.",
    video: "./reels/video8.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/35.jpg",
    shareCount: 300,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "pet_lovers",
    likeCount: 45800,
    isLiked: true,
    commentCount: 2300,
    caption: "Moments with a playful puppy captured during an evening walk.",
    video: "./reels/video9.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/23.jpg",
    shareCount: 1800,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "fashion_trendz",
    likeCount: 22090,
    isLiked: false,
    commentCount: 670,
    caption: "Winter fashion collection featuring modern streetwear.",
    video: "./reels/video10.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/50.jpg",
    shareCount: 480,
    isFollowed: false,
  },
];

let allReels = document.querySelector(".all-reels");
let isMuted = true;

function addData() {
  let sum = "";
  reels.forEach(function (elem, idx) {
    sum =
      sum +
      `           <div class="reel">
                <video autoplay loop ${elem.isMuted ? "muted" : ""} src="${
        elem.video
      }"></video>
                        <div id=${idx} class="mute">${
        elem.isMuted
          ? ' <i class="ri-volume-mute-fill"></i>'
          : '<i class="ri-volume-up-fill"></i> '
      }</div>
                <div class="bottom">
                    <div class="user">
                        <img src="${elem.userProfile}"
                            alt="">
                        <h4>${elem.username}</h4>
                        <button id=${idx} class='follow'>${
        elem.isFollowed ? "Unfollow" : "Follow"
      }</button>
                    </div>
                    <h3>${elem.caption}</h3>
                </div>
                <div class="right">
                    <div id=${idx} class="like">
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

            </div>`;
  });

  allReels.innerHTML = sum;
}

addData();

allReels.addEventListener("click", function (dets) {
  if (dets.target.className == "like") {
    //like button
    if (!reels[dets.target.id].isLiked) {
      reels[dets.target.id].likeCount++;
      reels[dets.target.id].isLiked = true;
    } else {
      reels[dets.target.id].likeCount--;
      reels[dets.target.id].isLiked = false;
    }
    addData();
  }

  //follow button
  if (dets.target.className == "follow") {
    if (!reels[dets.target.id].isFollowed) {
      reels[dets.target.id].isFollowed = true;
    } else {
      reels[dets.target.id].isFollowed = false;
    }
    addData();
  }

  // mute
  if (dets.target.className == "mute") {
    let clickedId = Number(dets.target.id);

    reels.forEach((reel, index) => {
      if (index === clickedId) {
        // toggle only current reel
        reel.isMuted = !reel.isMuted;
      } else {
        // all others always muted
        reel.isMuted = true;
      }
    });

    addData();
  }
});
