<template>
  <div class="video-player">
    <video class="video" src="@/assets/video.mp4" controls></video>
    <!-- <div class="controls">
      <button onclick="play(event)">
        <span class="play"></span><span class="pause"></span>
      </button>
      <button onclick="rewind(event)"></button>
      <div class="timeline">
        <div class="bar">
          <div class="inner"></div>
        </div>
      </div>
      <button onclick="forward(event)"></button>
      <button onclick="fullScreen(event)"></button>
      <button onclick="download(event)"></button>
    </div> -->
  </div>
</template>

<script lang="js">
// // Select the HTML5 video
// const video = document.getElementsByClassName("video")
// // set the pause button to display:none by default
// document.getElementsByClassName("play").style.display = "none"
// // update the progress bar
// video.addEventListener("timeupdate", () => {
//     let curr = (video.currentTime / video.duration) * 100
//     if(video.ended){
//         document.getElementsByClassName("play").style.display = "block"
//         document.getElementsByClassName("pause").style.display = "none"
//     }
//     document.getElementsByClassName('inner').style.width = `${curr}%`
// })
// // pause or play the video
// const play = (e) => {
//     // Condition when to play a video
//     if(video.paused){
//         document.getElementsByClassName("play").style.display = "none"
//         document.getElementsByClassName("pause").style.display = "block"
//         video.play()
//     }
//     else{
//         document.getElementsByClassName("play").style.display = "block"
//         document.getElementsByClassName("pause").style.display = "none"
//         video.pause()
//     }
// }
// // trigger fullscreen
// const fullScreen = (e) => {
//     e.preventDefault()
//     video.requestFullscreen()
// }
// // download the video
// const download = (e) => {
//     e.preventDefault()
//     let a = document.createElement('a')
//     a.href = video.src
//     a.target = "_blank"
//     a.download = ""
//     document.body.appendChild(a)
//     a.click()
//     document.body.removeChild(a)
// }
// // rewind the current time
// const rewind = (e) => {
//     video.currentTime = video.currentTime - ((video.duration/100) * 5)
// }
// // forward the current time
// const forward = (e) => {
//     video.currentTime = video.currentTime + ((video.duration/100) * 5)
// }
</script>

<style scoped lang="scss">
.video-player {
  margin-bottom: 60px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  &:hover .controls {
    opacity: 1;
  }
}

.video {
  max-width: 100%;
  border-radius: 53px;

  @media (max-width: $media-mobile-breakpoint) {
    border-radius: 12px;
  }
}

// .controls {
//   position: absolute;
//   bottom: 40px;
//   width: 100%;
//   display: flex;
//   justify-content: space-around;
//   opacity: 0.2;
//   transition: opacity 0.4s;
//   & button {
//     background: transparent;
//     color: #fff;
//     font-weight: bolder;
//     text-shadow: 2px 1px 2px #000;
//     border: none;
//     cursor: pointer;
//   }
//   & .timeline {
//     flex: 1;
//     display: flex;
//     align-items: center;
//     border: none;
//     border-right: 3px solid #ccc;
//     border-left: 3px solid #ccc;
//     & .bar {
//       background: rgb(1, 1, 65);
//       height: 4px;
//       flex: 1;
//       & .inner {
//         background: #ccc;
//         width: 0%;
//         height: 100%;
//       }
//     }
//   }
// }
</style>
