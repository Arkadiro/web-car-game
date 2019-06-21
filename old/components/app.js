
export function getCars() {
  const items = ['bmw', 'toyota', 'fiat'];
  let markup = '';

  items.forEach((item) => {
    markup +=
      `<div style="display:block; padding:10px">
        ${item}
      </div>`
  });

  const component = `
<div style="display:flex; align-items:center">
  ${markup}
</div>`

  return component
}


