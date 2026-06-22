let main = document.querySelector('main');
const teamMembers = [
  {
    name: "Aarav Sharma",
    role: "Frontend Developer",
    details: "Works with HTML, CSS, JavaScript, and React to build user-friendly interfaces.",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Neha Verma",
    role: "Backend Developer",
    details: "Handles server-side logic using Node.js, Express, and MongoDB.",
    img: "https://randomuser.me/api/portraits/women/45.jpg"
  },
  {
    name: "Rohan Patel",
    role: "UI/UX Designer",
    details: "Designs clean layouts, wireframes, and user experiences using Figma.",
    img: "https://randomuser.me/api/portraits/men/65.jpg"
  },
  {
    name: "Priya Singh",
    role: "Data Analyst",
    details: "Analyzes data and creates insights using Python, SQL, and Power BI.",
    img: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    name: "Karan Mehta",
    role: "DevOps Engineer",
    details: "Manages CI/CD pipelines and cloud infrastructure on AWS.",
    img: "https://randomuser.me/api/portraits/men/12.jpg"
  }
];let ctn=0;
function render() {
  main.innerHTML = `
    <div class="cards">
      <img src="${teamMembers[ctn].img}" alt="">
      <h3>${teamMembers[ctn].name}</h3>
      <h4>${teamMembers[ctn].role}</h4>
      <p>${teamMembers[ctn].details}</p>
    </div>
      <div class="cursor">    <img src="https://p1.hiclipart.com/preview/490/575/582/aesthetics-s-mouse-cursor.jpg" alt="">
</div>

    <div class="btns">
      <button id="prev">Prev</button>
      <button id="nxt">Next</button>
    </div>
  `;
  let c=document.querySelector('.cursor');
main.addEventListener('mousemove',function(get){
        c.style.left=get.x+'px';
        c.style.top=get.y+'px';
})

  document.querySelector('#nxt').addEventListener('click', next);
  document.querySelector('#prev').addEventListener('click', prev);
}
render();



function next() {
  if (ctn < teamMembers.length - 1) {
    ctn++;
    render();
  }
}

function prev() {
  if (ctn > 0) {
    ctn--;
    render();
  }
}
