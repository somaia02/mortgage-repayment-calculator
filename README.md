# Frontend Mentor - Mortgage repayment calculator solution

This is a solution to the [Mortgage repayment calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)

## Overview

### The challenge

Users should be able to:

- Input mortgage information and see monthly repayment and total repayment amounts after submitting the form
- See form validation messages if any field is incomplete
- Complete the form only using their keyboard
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshots/desktop.png)
![](./screenshots/mobile.png)

### Links

Live Site URL: [Mortgage Calculator](https://somaia02.github.io/mortgage-repayment-calculator/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

I learned that formatting the input while the user is typing could cause issues and we can update the displayed value when the focus moves away from the input.

```js
function handleAmountBlur() {
  setAmount({
    ...amount,
    displayed:
      amount.clean === "" ? "" : Number(amount.clean).toLocaleString("en-US"),
  });
}
```

### Useful resources

- [onSubmit vs onClick](https://tevpro.com/blog/who-fires-first-onclick-or-onsubmit) - This helped me understand why we should keep the validation in the submit handler instead of the submit button click handler. Firing a click event when a form is submitted via other methods depends on the browser and is not guaranteed.
