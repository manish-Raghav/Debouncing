# Debouncing in JavaScript

## What is Debouncing?

Debouncing is a JavaScript technique used to delay the execution of a function until a certain amount of time has passed since the last event occurred.

It helps improve performance by preventing a function from being called repeatedly in a short period of time.

---

## Why Do We Need Debouncing?

Consider a search input field.

Without debouncing, every key press triggers a search operation:

```text
M
Ma
Man
Mani
Manis
Manish
```

This results in multiple function calls and unnecessary API requests.

With debouncing, the function executes only after the user stops typing for a specified delay.

Benefits:

- Improves performance
- Reduces API calls
- Enhances user experience
- Prevents unnecessary computations

---

## Syntax

```js
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
```

---

## Example

### HTML

```html
<input type="text" class="search" placeholder="Search users..." />
<ul class="list"></ul>
```

### JavaScript

```js
const searchInput = document.querySelector(".search");

function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

function searchUser() {
  console.log("Searching:", searchInput.value);
}

searchInput.addEventListener("input", debounce(searchUser, 500));
```

---

## How It Works

1. User types a character.
2. A timer starts.
3. If the user types again before the delay ends, the old timer is cleared.
4. A new timer starts.
5. When the user stops typing for the specified delay, the function executes.

---

## Real-World Use Cases

### Search Bars

```js
searchInput.addEventListener("input", debounce(searchUser, 500));
```

### API Requests

```js
debounce(fetchUsers, 500);
```

### Window Resize

```js
window.addEventListener("resize", debounce(handleResize, 300));
```

### Auto Suggestions

```js
searchInput.addEventListener("input", debounce(showSuggestions, 400));
```

---

## Debouncing vs Throttling

| Debouncing                                  | Throttling                        |
| ------------------------------------------- | --------------------------------- |
| Executes after user stops triggering events | Executes at regular intervals     |
| Best for search inputs                      | Best for scroll and resize events |
| Reduces unnecessary calls                   | Limits call frequency             |

---

## Time Complexity

- Event Handling: O(1)
- Timer Management: O(1)

The debouncing mechanism itself has constant time complexity.

---

## Interview Definition

Debouncing is a technique that delays the execution of a function until a specified delay has passed since the last event occurred. It is commonly used to optimize search inputs, API requests, resize events, and auto-suggestion features.

---

## Author

Manish Raghav

Frontend Developer | MERN Stack Developer
