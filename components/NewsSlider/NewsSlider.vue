<template>
    <div class="slideshow-container">
        <NewsCard v-for="(newsItem, index) in news" :key="newsItem.title" class="mySlides"
            :class="{ 'fade_out': index != 0 }" :label="newsItem.title" :img="newsItem.img" />

        <MyGradient />
        <div class="dots">
            <span v-for="(newsItem, index) in news" :key="newsItem.title + index" @click="changeSlide(index)" tabindex="0"
                class="dot" :class="{ 'active': index == 0 }"></span>
        </div>
    </div>
</template>

<script lang="ts">
import NewsCard from '@/components/NewsSlider/NewsCard.vue';
import MyGradient from '@/components/UI/MyGradient.vue';

export default {
    data() {
        return {
            slideIndex: -1,
            sliderChangeInterval: 5000,
            sliderTimeout: 0,

            news: [
                { title: 'Первая супер новость', img: 'https://raw.githubusercontent.com/osef-art/osef-art.github.io/master/src/assets/wallpapers/canyon.jpg' },
                { title: 'Вторая супер новость', img: 'https://m.media-amazon.com/images/I/31Y+R3Y3nvL._SL1000_.jpg' },
                { title: 'третья Супер Новость', img: 'https://raw.githubusercontent.com/osef-art/osef-art.github.io/master/src/assets/wallpapers/smoke.jpg' }
            ]
        };
    },
    mounted() {
        this.$data.sliderTimeout = setTimeout(() => this.showSlides(), this.$data.sliderChangeInterval, "Start Slideshow");
        console.log('mounted');
    },
    unmounted(){
        clearTimeout(this.$data.sliderTimeout);
    },
    methods: {
        showSlides() {
            let slideIndex = this.$data.slideIndex;
            let slides = document.getElementsByClassName("mySlides");
            let dots = document.getElementsByClassName("dot");

            for (let i = 0; i < slides.length; i++) {
                slides[i].classList.add('fade_out');
            }

            for (let i = 0; i < dots.length; i++) {
                dots[i].classList.remove('active');
            }

            slideIndex++;
            if (slideIndex > slides.length - 1) {
                slideIndex = 0;
            }

            slides[slideIndex]?.classList.remove('fade_out');

            dots[slideIndex]?.classList.add('active');


            this.$data.slideIndex = slideIndex;
            this.$data.sliderTimeout = setTimeout(() => this.showSlides(), this.$data.sliderChangeInterval, "Slideshow");
        },

        changeSlide(slideIndex: number) {
            clearTimeout(this.$data.sliderTimeout)
            this.$data.slideIndex = slideIndex - 1
            this.showSlides()
        }
    },
    components: { NewsCard, MyGradient }
}
</script>

<style scoped lang="scss">
* {
    box-sizing: border-box;
}

.mySlides {
    display: block;
}

/* Slideshow container */
.slideshow-container {
    position: relative;
}

/* The dots/bullets/indicators */

.dots {
    position: absolute;
    top: 50%;
    right: 10px;
    transform: translateY(-50%);
    display: flex;
    gap: 5px;
    flex-direction: column;
}

.dot {
    height: 10px;
    width: 10px;
    margin: 0 2px;
    background-color: $dark-background;
    border-radius: 10%;
    transition: background-color 0.6s ease;
}

.dot:hover {
    cursor: pointer;
}

.active {
    background-color: $dot-active;
}

.fade_out {
    display: none;
    width: 100%;
    top: 0;
    animation-name: fade-out;
    position: absolute;
    animation-duration: 1.5s;
}

@keyframes fade-out {
    from {
        opacity: 1;
        display: block;
    }

    to {
        opacity: 0;
    }
}
</style>