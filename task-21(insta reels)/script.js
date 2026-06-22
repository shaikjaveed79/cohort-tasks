const reels = [
  {
    username: "wander_with_me",
    likeCount: 4520,
    isLiked: true,ismuted:true,
    caption: "Chasing sunsets 🌅",
    commentCount: 312,
    userProfile: "https://randomuser.me/api/portraits/women/12.jpg",
    video: "./reelsvid/sv1.mp4",
    shareCount: 180,
    isFollowed: true
  },
  {
    username: "daily_vibes",
    likeCount: 2380,ismuted:true,
    isLiked: false,
    caption: "Good energy only ✨",
    commentCount: 145,
    userProfile: "https://randomuser.me/api/portraits/men/22.jpg",
    video: "./reelsvid/v2.mp4",
    shareCount: 76,
    isFollowed: false
  },
  {
    username: "foodie_addict",
    likeCount: 6890,
    isLiked: true,ismuted:true,
    caption: "This taste >> 😋🔥",
    commentCount: 540,
    userProfile: "https://randomuser.me/api/portraits/women/32.jpg",
    video: "./reelsvid/sv2.mp4",
    shareCount: 420,
    isFollowed: true
  },
  {
    username: "travel.diaries",
    likeCount: 5120,
    isLiked: false,
    caption: "Lost in the right direction ✈️",
    commentCount: 388,
    userProfile: "https://randomuser.me/api/portraits/men/42.jpg",
    video: "./reelsvid/v2.mp4",
    shareCount: 210,
    isFollowed: false
  },
  {
    username: "fit_lifestyle",
    likeCount: 3740,
    isLiked: true,ismuted:true,
    caption: "Consistency is the key 💪",
    commentCount: 260,
    userProfile: "https://randomuser.me/api/portraits/men/52.jpg",
    video: "./reelsvid/v1.mp4",
    shareCount: 130,
    isFollowed: true
  },
  {
    username: "street_style",
    likeCount: 4210,
    isLiked: true,ismuted:true,
    caption: "Outfit check ✔️",
    commentCount: 298,
    userProfile: "https://randomuser.me/api/portraits/women/62.jpg",
    video: "./reelsvid/v2.mp4",
    shareCount: 165,
    isFollowed: true
  },
  {
    username: "music_mood",
    likeCount: 2950,
    isLiked: false,ismuted:true,
    caption: "Volume up 🎧",
    commentCount: 180,
    userProfile: "https://randomuser.me/api/portraits/men/72.jpg",
    video: "./reelsvid/v1.mp4",
    shareCount: 95,
    isFollowed: false
  },
  {
    username: "pet_love",
    likeCount: 8320,
    isLiked: true,ismuted:true,
    caption: "Pure happiness 🐶❤️",
    commentCount: 640,
    userProfile: "https://randomuser.me/api/portraits/women/82.jpg",
    video: "./reelsvid/v2.mp4",
    shareCount: 510,
    isFollowed: true
  },
  {
    username: "life_unfiltered",
    likeCount: 1890,
    isLiked: false,ismuted:true,
    caption: "Just being me 🤍",
    commentCount: 112,
    userProfile: "https://randomuser.me/api/portraits/men/92.jpg",
    video: "./reelsvid/v1.mp4",
    shareCount: 58,
    isFollowed: false
  },
  {
    username: "night.aesthetic",
    likeCount: 4670,
    isLiked: true,
    caption: "City lights & late nights 🌃",
    commentCount: 330,
    userProfile: "https://randomuser.me/api/portraits/men/92.jpg",
    ismuted:true,
    video: "./reelsvid/v2.mp4",
    shareCount: 205,
    isFollowed: true
  }
];
let allreals = document.querySelector('.all-reels');

function adddata() {
  var sum = ''


  reels.forEach(function (elem, idx) {
    sum = sum + `<div class="reel">
                    <video src="${elem.video}" ${elem.ismuted ? 'muted':''} autoplay></video>
                    <div class="bottom">
                        <div  class="user">
                            <img src="${elem.userProfile}" alt="">
                            <h4>${elem.username}</h4>
                            <button id=${idx} class="follow">${elem.isFollowed ? 'UnFollow' : 'Follow'}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                      
                    </div>
                      
                          <button id="${idx}" class="sound" >${!elem.ismuted ? '<i class="ri-volume-up-fill"></i>' : '<i class="ri-volume-mute-fill"></i>'}</button>   
                      
                    <div class="right">
                        <div id=${idx} class="like">
                            <h4 class="like-icon">${elem.isLiked ? '<i class="ri-heart-fill love"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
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
                </div>
    `

  }); allreals.innerHTML = sum;
}
adddata();

allreals.addEventListener('click', function (dets) {
  console.log(reels[dets.target.id].isLiked);
  if(dets.target.className=='sound'){
    console.log(dets.target.className);
    if(!reels[dets.target.id].ismuted){
      reels[dets.target.id].ismuted = true;
    }
    else{
      reels[dets.target.id].ismuted = false;
    }
  adddata();

  }
  if (dets.target.className == 'like') {
    if (!reels[dets.target.id].isLiked) {
      reels[dets.target.id].likeCount++;

      reels[dets.target.id].isLiked = true;
    } else {
      reels[dets.target.id].likeCount--;

      reels[dets.target.id].isLiked = false;
    }
  adddata();

  }
  if (dets.target.className == 'follow') {
    if (!reels[dets.target.id].isFollowed) {
      reels[dets.target.id].isFollowed = false;
    }
    else {
      reels[dets.target.id].isFollowed = true;

    }
  adddata();

  }
  
})
