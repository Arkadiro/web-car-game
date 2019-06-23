const buttons = document.getElementsByTagName('button');
const links = document.getElementsByTagName('a');
const images = document.getElementsByTagName('img');
const cards = document.getElementsByClassName('card__details');
const inputs = document.getElementsByTagName('input');

//TODO: -Improve code structure

export default function () {
    window.onhashchange = () => {
        if (location.hash === '#1') { 
            window.rivraddon.trackPbjsEvent('1-visited') 
          } 
    }
    if (buttons.length > 0) {
        Array.from(buttons).forEach((button, i) => {
            button.addEventListener('click', function () {
                window.rivraddon.trackPbjsEvent('button-click', i);
            })
        });
    }

    if (links.length > 0) {
        Array.from(links).forEach((link, i) => {
            link.addEventListener('click', function () {
                window.rivraddon.trackPbjsEvent('link-click', i);
            })
        });
    }

    if (images.length  > 0) {
        Array.from(images).forEach((image, i) => {
            image.addEventListener('mouseover', function () {
                window.rivraddon.trackPbjsEvent('image-mouseover', i);
            })
        });
    }

    if (cards.length  > 0) {
        Array.from(cards).forEach((card, i) => {
            card.addEventListener('mouseover', function () {
                window.rivraddon.trackPbjsEvent('card-mouseover', i);
            })
        });
    }

    if (inputs.length  > 0) {
        Array.from(inputs).forEach((input, i) => {
            input.addEventListener('change', function () {
                window.rivraddon.trackPbjsEvent('input-changed', i);
            })
        });
    }
}