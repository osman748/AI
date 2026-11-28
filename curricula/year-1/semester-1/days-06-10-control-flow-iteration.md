# Year 1 — Semester 1, Days 6–10
## Control Flows & Iteration Protocols

This teaching sequence expands the supplied curriculum topic: “Iterators vs generators, manual overrides of `__iter__` and `__next__` protocols cleanly evaluated via pytest.” It supplements, rather than replaces, the source curriculum.

| Day | Lesson | Core outcomes |
|---|---|---|
| 6 | Python control flow — decisions and loops | Use if/elif/else, for and while; reason about termination and loop control |
| 7 | Iterables, iterators and the iterator protocol | Distinguish iterable and iterator; use iter(), next() and StopIteration |
| 8 | Implementing __iter__ and __next__ | Build a stateful iterator; handle exhaustion correctly |
| 9 | Generators, yield and lazy evaluation | Write generator functions and expressions; compose lazy pipelines |
| 10 | Testing iterators and generators with pytest | Test yielded values, boundaries, exhaustion and repeat consumption |

## Learning sequence

### Day 6 — Control flow
A conditional selects a branch based on Boolean expressions. A `for` loop consumes values from an iterable; a `while` loop repeats while its condition is true. Learners practise branch coverage, loop invariants at an introductory level, and termination reasoning.

### Day 7 — Iteration protocol
An iterable can produce an iterator. An iterator produces one item at a time, maintains state, and signals completion by raising `StopIteration`. A Python `for` loop performs this protocol automatically.

### Day 8 — Custom iterators
Implement `__iter__` and `__next__`. The iterator must return the next item or raise `StopIteration` when exhausted. Compare a one-shot iterator with a reusable container that creates a fresh iterator.

### Day 9 — Generators
A generator function uses `yield` to produce values incrementally and suspend its execution state between requests. Generator expressions support lazy processing and can reduce intermediate memory use; they are generally single-pass.

### Day 10 — pytest assessment
Test observable behavior: exact yielded sequence, empty and boundary cases, filtering, and exhaustion. Example commands:

```bash
python -m pip install pytest
python -m pytest -q
```

Example test file:

```python
from iter_tools import countdown, positive_only

def test_countdown_values():
    assert list(countdown(3)) == [3, 2, 1]

def test_countdown_zero_is_empty():
    assert list(countdown(0)) == []

def test_positive_only_filters_values():
    assert list(positive_only([-1, 0, 2, 5])) == [2, 5]

def test_generator_is_consumed():
    values = countdown(2)
    assert list(values) == [2, 1]
    assert list(values) == []
```

## Assessment criteria

A learner completing this block should be able to:
- Explain the iterable/iterator distinction.
- Describe the roles of `iter()`, `next()`, and `StopIteration`.
- Implement a correct stateful iterator.
- Write a generator function and explain lazy evaluation.
- Write pytest tests for normal, empty, boundary, and exhausted cases.

## Published lessons

- [Day 6 — Control flow](https://novase1.wordpress.com/year-1-day-6-python-control-flow/)
- [Day 7 — Iterables and iterators](https://novase1.wordpress.com/year-1-day-7-iterables-iterators/)
- [Day 8 — Custom iterator protocol](https://novase1.wordpress.com/year-1-day-8-implementing-iterator-protocol/)
- [Day 9 — Generators](https://novase1.wordpress.com/year-1-day-9-python-generators-lazy-evaluation/)
- [Day 10 — pytest](https://novase1.wordpress.com/year-1-day-10-testing-iterators-generators-pytest/)

## Accuracy notes

- The lesson sequence is an instructional elaboration of the supplied curriculum.
- Python implementation details vary by version; this block focuses on the language-level iterator protocol.
- Learners on mobile devices may use a browser-based Python environment first; pytest installation requires an environment that supports package installation.
