const courseQuestions = [
 [
  [
   "What does this print?",
   "String a = new String(\"IT\");\nString b = new String(\"IT\");\nSystem.out.print(a == b);",
   "false|true|Compile error",
   "== checks object identity. Use equals() for string content."
  ],
  [
   "Replace the blank to avoid indexing past the array.",
   "for (int i = 0; i ___ arr.length; i++) {\n    sum += arr[i];\n}",
   "<",
   "The last valid index is length minus one."
  ],
  [
   "Which option would you use to refer to the current object?",
   "",
   "this|implements|abstract|extends",
   "Use this to refer to the current object."
  ],
  [
   "Which option would you use to prevent a method from being overridden?",
   "",
   "final|private|finally|throws",
   "Use final to prevent a method from being overridden."
  ],
  [
   "Which option would you use to declare that a class satisfies an interface?",
   "",
   "implements|extends|finally|final",
   "Use implements to declare that a class satisfies an interface."
  ],
  [
   "Which option would you use to inherit from a superclass?",
   "",
   "extends|static|super|final",
   "Use extends to inherit from a superclass."
  ],
  [
   "Which term matches this description?",
   "Resizable indexed sequence backed by an array.",
   "ArrayList|HashSet|StringBuilder|PriorityQueue",
   "ArrayList — resizable indexed sequence backed by an array."
  ],
  [
   "Which option would you use to invoke the parent constructor with arguments?",
   "",
   "super|abstract|this|throws",
   "Use super to invoke the parent constructor with arguments."
  ],
  [
   "Which option would you use to restrict a member to its enclosing top-level class and nested types?",
   "",
   "private|throws|this|throw",
   "Use private to restrict a member to its enclosing top-level class and nested types."
  ],
  [
   "Which option would you use to attach a field to the class itself?",
   "",
   "static|throws|super|throw",
   "Use static to attach a field to the class itself."
  ],
  [
   "Which option would you use to data carrier with generated accessors?",
   "",
   "record|CompletableFuture.thenCompose|try-with-resources|CopyOnWriteArrayList",
   "record — data carrier with generated accessors."
  ],
  [
   "Which option would you use to restrict permitted subclasses?",
   "",
   "sealed|CompletableFuture.thenCompose|Comparator|CountDownLatch",
   "sealed — restrict permitted subclasses."
  ],
  [
   "Which option would you use to define natural ordering?",
   "",
   "Comparable|CyclicBarrier|record|Comparator",
   "Comparable — define natural ordering."
  ],
  [
   "Which option would you use to supply external ordering?",
   "",
   "Comparator|CopyOnWriteArrayList|record|Stream.filter",
   "Comparator — supply external ordering."
  ],
  [
   "Which option would you use to retain matching elements?",
   "",
   "Stream.filter|CountDownLatch|Comparator|ForkJoinPool",
   "Stream.filter — retain matching elements."
  ],
  [
   "Two threads update a counter. Which operation makes the increment atomic?",
   "int count = 0;",
   "AtomicInteger.incrementAndGet()|volatile int with count++|count = count + 1",
   "An atomic increment combines the read and write into one operation."
  ],
  [
   "Which term matches this description?",
   "Queue whose head is the least element under its ordering.",
   "PriorityQueue|TreeMap|Runnable|ArrayDeque",
   "PriorityQueue — queue whose head is the least element under its ordering."
  ],
  [
   "Which term matches this description?",
   "Task with a void run method.",
   "Runnable|StringBuilder|Optional|TreeMap",
   "Runnable — task with a void run method."
  ],
  [
   "Which term matches this description?",
   "Mutable character sequence without synchronization overhead.",
   "StringBuilder|ArrayList|ArrayDeque|TreeMap",
   "StringBuilder — mutable character sequence without synchronization overhead."
  ],
  [
   "Which term matches this description?",
   "Hash-based mapping with insertion order by default.",
   "LinkedHashMap|ArrayList|Optional|ArrayDeque",
   "LinkedHashMap — hash-based mapping with insertion order by default."
  ],
  [
   "Which option would you use to provide cleanup after a try block on normal or exceptional exit?",
   "",
   "finally|extends|abstract|this",
   "Use finally to provide cleanup after a try block on normal or exceptional exit."
  ],
  [
   "Which term matches this description?",
   "Key-value pairs sorted by key.",
   "TreeMap|ArrayDeque|HashSet|Callable",
   "TreeMap — key-value pairs sorted by key."
  ],
  [
   "Which term matches this description?",
   "Container for a possibly absent non-null result.",
   "Optional|AutoCloseable|PriorityQueue|LinkedHashMap",
   "Optional — container for a possibly absent non-null result."
  ],
  [
   "Which term matches this description?",
   "Resource type required by try-with-resources.",
   "AutoCloseable|LinkedHashMap|Runnable|StringBuilder",
   "AutoCloseable — resource type required by try-with-resources."
  ],
  [
   "Which option would you use to raise an exception instance?",
   "",
   "throw|private|static|final",
   "Use throw to raise an exception instance."
  ],
  [
   "Which term matches this description?",
   "Resizable double-ended queue backed by an array.",
   "ArrayDeque|ArrayList|Optional|StringBuilder",
   "ArrayDeque — resizable double-ended queue backed by an array."
  ],
  [
   "Which option would you use to declare checked exceptions on a method?",
   "",
   "throws|this|finally|static",
   "Use throws to declare checked exceptions on a method."
  ],
  [
   "Which option would you use to allow a class to declare methods without bodies while preventing direct construction?",
   "",
   "abstract|throw|static|throws",
   "Use abstract to allow a class to declare methods without bodies while preventing direct construction."
  ],
  [
   "Which term matches this description?",
   "Task with a call method that can return a value.",
   "Callable|StringBuilder|Runnable|Optional",
   "Callable — task with a call method that can return a value."
  ],
  [
   "Which term matches this description?",
   "Hash-based set without guaranteed iteration order.",
   "HashSet|StringBuilder|AutoCloseable|TreeMap",
   "HashSet — hash-based set without guaranteed iteration order."
  ],
  [
   "You need to atomically update one mapping. Which option fits?",
   "",
   "ConcurrentHashMap.compute|ForkJoinPool|BlockingQueue.take|CopyOnWriteArrayList",
   "ConcurrentHashMap.compute — atomically update one mapping."
  ],
  [
   "What is the purpose of volatile in this context?",
   "",
   "publish a flag without locking|atomically update one mapping|permit simultaneous readers but exclusive writes|reduce contention on a statistics counter",
   "volatile — publish a flag without locking."
  ],
  [
   "You need to reduce contention on a statistics counter. Which option fits?",
   "",
   "LongAdder|ThreadLocal|CountDownLatch|BlockingQueue.take",
   "LongAdder — reduce contention on a statistics counter."
  ],
  [
   "Which option lets you associate state with each thread?",
   "",
   "ThreadLocal|LongAdder|CompletableFuture.thenCompose|BlockingQueue.take",
   "ThreadLocal — associate state with each thread."
  ],
  [
   "What is the purpose of CompletableFuture.thenCompose in this context?",
   "",
   "flatten a dependent async stage|limit concurrent resource users|publish a flag without locking|permit simultaneous readers but exclusive writes",
   "CompletableFuture.thenCompose — flatten a dependent async stage."
  ],
  [
   "Which option lets you wait for a fixed number of completions once?",
   "",
   "CountDownLatch|Semaphore|LongAdder|BlockingQueue.take",
   "CountDownLatch — wait for a fixed number of completions once."
  ],
  [
   "You need to repeatedly synchronize a group at checkpoints. Which option fits?",
   "",
   "CyclicBarrier|ConcurrentHashMap.compute|ForkJoinPool|LongAdder",
   "CyclicBarrier — repeatedly synchronize a group at checkpoints."
  ],
  [
   "What is the purpose of Semaphore in this context?",
   "",
   "limit concurrent resource users|wait for a fixed number of completions once|flatten a dependent async stage|execute recursive tasks using work stealing",
   "Semaphore — limit concurrent resource users."
  ],
  [
   "You need to refer without preventing collection. Which option fits?",
   "",
   "WeakReference|AtomicReference.compareAndSet|BlockingQueue.take|CountDownLatch",
   "WeakReference — refer without preventing collection."
  ],
  [
   "Which option lets you close resources in reverse declaration order?",
   "",
   "try-with-resources|volatile|CyclicBarrier|ForkJoinPool",
   "try-with-resources — close resources in reverse declaration order."
  ],
  [
   "What is the purpose of ReentrantReadWriteLock in this context?",
   "",
   "permit simultaneous readers but exclusive writes|atomically update one mapping|replace a reference only if unchanged|wait for a fixed number of completions once",
   "ReentrantReadWriteLock — permit simultaneous readers but exclusive writes."
  ],
  [
   "Which option lets you provide snapshot iterators for rare writes?",
   "",
   "CopyOnWriteArrayList|CountDownLatch|AtomicReference.compareAndSet|CyclicBarrier",
   "CopyOnWriteArrayList — provide snapshot iterators for rare writes."
  ],
  [
   "You need to wait for an element when empty. Which option fits?",
   "",
   "BlockingQueue.take|CopyOnWriteArrayList|ForkJoinPool|WeakReference",
   "BlockingQueue.take — wait for an element when empty."
  ],
  [
   "What is the purpose of AtomicReference.compareAndSet in this context?",
   "",
   "replace a reference only if unchanged|permit simultaneous readers but exclusive writes|refer without preventing collection|execute recursive tasks using work stealing",
   "AtomicReference.compareAndSet — replace a reference only if unchanged."
  ],
  [
   "You need to execute recursive tasks using work stealing. Which option fits?",
   "",
   "ForkJoinPool|CopyOnWriteArrayList|try-with-resources|AtomicReference.compareAndSet",
   "ForkJoinPool — execute recursive tasks using work stealing."
  ]
 ],
 [
  [
   "What does this print?",
   "print(list(range(1, 5, 2)))",
   "[1, 3]|[1, 3, 5]|[1, 2, 3, 4]",
   "The stop value is excluded."
  ],
  [
   "Fill in the built-in function that counts items.",
   "items = [3, 8, 4]\nprint(___(items))",
   "len",
   "len returns the number of items in a sequence."
  ],
  [
   "Which option would you use to exit the innermost loop immediately?",
   "",
   "break|with|except|lambda",
   "Use break to exit the innermost loop immediately."
  ],
  [
   "Which option would you use to handle a matching exception?",
   "",
   "except|yield|nonlocal|pass",
   "Use except to handle a matching exception."
  ],
  [
   "Which option would you use to produce a new list in sorted order?",
   "",
   "sorted|filter|range|reversed",
   "Use sorted to produce a new list in sorted order."
  ],
  [
   "Which option would you use to represent an arithmetic sequence of integers?",
   "",
   "range|enumerate|map|isinstance",
   "Use range to represent an arithmetic sequence of integers."
  ],
  [
   "Which option would you use to skip to the next iteration?",
   "",
   "continue|except|assert|nonlocal",
   "Use continue to skip to the next iteration."
  ],
  [
   "Which option would you use to test whether at least one element is truthy?",
   "",
   "any|all|map|filter",
   "Use any to test whether at least one element is truthy."
  ],
  [
   "Which option would you use to supply an empty statement?",
   "",
   "pass|lambda|yield|except",
   "Use pass to supply an empty statement."
  ],
  [
   "Which option would you use to pair each element with its index?",
   "",
   "enumerate|any|range|sorted",
   "Use enumerate to pair each element with its index."
  ],
  [
   "Which option would you use to deduplicate hashable values?",
   "",
   "set|__slots__|tuple|weakref.ref",
   "set — deduplicate hashable values."
  ],
  [
   "Which option would you use to read a missing key with a fallback?",
   "",
   "dict.get|functools.wraps|__enter__|itertools.islice",
   "dict.get — read a missing key with a fallback."
  ],
  [
   "Which option would you use to bundle values in an immutable sequence?",
   "",
   "tuple|yield from|set|__exit__",
   "tuple — bundle values in an immutable sequence."
  ],
  [
   "Which option would you use to pop efficiently from either end?",
   "",
   "deque|weakref.ref|asyncio.Lock|__getattr__",
   "deque — pop efficiently from either end."
  ],
  [
   "Which option would you use to tally hashable items?",
   "",
   "Counter|__enter__|asyncio.Lock|asyncio.gather",
   "Counter — tally hashable items."
  ],
  [
   "Which default prevents calls from sharing one list?",
   "def save(x, items=[]):\n    items.append(x)\n    return items",
   "None, then create a list if items is None|list() as the default|An empty list as the default",
   "Python evaluates default arguments once when defining the function."
  ],
  [
   "Which option would you use to produce a value and suspend a generator?",
   "",
   "yield|break|except|raise",
   "Use yield to produce a value and suspend a generator."
  ],
  [
   "Which option would you use to iterate over a sequence from last to first?",
   "",
   "reversed|range|map|sum",
   "Use reversed to iterate over a sequence from last to first."
  ],
  [
   "Which option would you use to check a debugging condition when optimizations are disabled?",
   "",
   "assert|raise|break|yield",
   "Use assert to check a debugging condition when optimizations are disabled."
  ],
  [
   "Which option would you use to signal an exception explicitly?",
   "",
   "raise|break|except|lambda",
   "Use raise to signal an exception explicitly."
  ],
  [
   "Which option would you use to rebind a variable from an enclosing function?",
   "",
   "nonlocal|with|lambda|except",
   "Use nonlocal to rebind a variable from an enclosing function."
  ],
  [
   "Which option would you use to check a value against a class including its subclasses?",
   "",
   "isinstance|enumerate|map|zip",
   "Use isinstance to check a value against a class including its subclasses."
  ],
  [
   "Which option would you use to create an anonymous expression function?",
   "",
   "lambda|pass|global|except",
   "Use lambda to create an anonymous expression function."
  ],
  [
   "Which option would you use to apply a function lazily to each element?",
   "",
   "map|range|sorted|isinstance",
   "Use map to apply a function lazily to each element."
  ],
  [
   "Which option would you use to manage entry and exit of a context manager?",
   "",
   "with|continue|raise|yield",
   "Use with to manage entry and exit of a context manager."
  ],
  [
   "Which option would you use to add numbers from an iterable?",
   "",
   "sum|zip|any|filter",
   "Use sum to add numbers from an iterable."
  ],
  [
   "Which option would you use to target the module-level binding from a function?",
   "",
   "global|pass|lambda|continue",
   "Use global to target the module-level binding from a function."
  ],
  [
   "Which option would you use to test whether every element is truthy?",
   "",
   "all|filter|reversed|sorted",
   "Use all to test whether every element is truthy."
  ],
  [
   "Which option would you use to keep elements that pass a predicate?",
   "",
   "filter|enumerate|zip|map",
   "Use filter to keep elements that pass a predicate."
  ],
  [
   "Which option would you use to combine iterables into tuples until the shortest ends by default?",
   "",
   "zip|sorted|any|all",
   "Use zip to combine iterables into tuples until the shortest ends by default."
  ],
  [
   "You need to delegate generator operations. Which option fits?",
   "",
   "yield from|itertools.islice|functools.wraps|__exit__",
   "yield from — delegate generator operations."
  ],
  [
   "What is the purpose of contextmanager in this context?",
   "",
   "turn a generator into a context manager|execute CPU tasks in separate processes|collect awaitable results in input order|serialize access across cooperating coroutines",
   "contextmanager — turn a generator into a context manager."
  ],
  [
   "You need to produce the value bound by with as. Which option fits?",
   "",
   "__enter__|contextmanager|asyncio.Lock|functools.wraps",
   "__enter__ — produce the value bound by with as."
  ],
  [
   "Which option lets you optionally suppress an exception on context exit?",
   "",
   "__exit__|yield from|asyncio.Lock|ProcessPoolExecutor",
   "__exit__ — optionally suppress an exception on context exit."
  ],
  [
   "What is the purpose of __slots__ in this context?",
   "",
   "restrict instance attributes without a default dictionary|delegate generator operations|execute CPU tasks in separate processes|serialize access across cooperating coroutines",
   "__slots__ — restrict instance attributes without a default dictionary."
  ],
  [
   "Which option lets you handle missing attribute reads?",
   "",
   "__getattr__|weakref.ref|itertools.islice|asyncio.Lock",
   "__getattr__ — handle missing attribute reads."
  ],
  [
   "You need to allocate an instance before initialization. Which option fits?",
   "",
   "__new__|lru_cache|__slots__|__getattr__",
   "__new__ — allocate an instance before initialization."
  ],
  [
   "What is the purpose of functools.wraps in this context?",
   "",
   "preserve metadata on a decorator wrapper|restrict instance attributes without a default dictionary|produce the value bound by with as|evict least recently used function results",
   "functools.wraps — preserve metadata on a decorator wrapper."
  ],
  [
   "You need to collect awaitable results in input order. Which option fits?",
   "",
   "asyncio.gather|yield from|ProcessPoolExecutor|__slots__",
   "asyncio.gather — collect awaitable results in input order."
  ],
  [
   "Which option lets you serialize access across cooperating coroutines?",
   "",
   "asyncio.Lock|yield from|__new__|contextmanager",
   "asyncio.Lock — serialize access across cooperating coroutines."
  ],
  [
   "What is the purpose of ProcessPoolExecutor in this context?",
   "",
   "execute CPU tasks in separate processes|delegate generator operations|serialize access across cooperating coroutines|evict least recently used function results",
   "ProcessPoolExecutor — execute CPU tasks in separate processes."
  ],
  [
   "Which option lets you avoid keeping the target alive?",
   "",
   "weakref.ref|deepcopy|__getattr__|asyncio.Lock",
   "weakref.ref — avoid keeping the target alive."
  ],
  [
   "You need to recursively duplicate nested mutable objects. Which option fits?",
   "",
   "deepcopy|__slots__|functools.wraps|lru_cache",
   "deepcopy — recursively duplicate nested mutable objects."
  ],
  [
   "What is the purpose of lru_cache in this context?",
   "",
   "evict least recently used function results|optionally suppress an exception on context exit|handle missing attribute reads|restrict instance attributes without a default dictionary",
   "lru_cache — evict least recently used function results."
  ],
  [
   "You need to take a lazy slice of an iterator. Which option fits?",
   "",
   "itertools.islice|__exit__|ProcessPoolExecutor|deepcopy",
   "itertools.islice — take a lazy slice of an iterator."
  ]
 ],
 [
  [
   "What should identify a list item that can move?",
   "items.map(item => <Row key={...} />)",
   "A stable item ID|A random value|The current index",
   "Stable keys let React keep component state with the right item."
  ],
  [
   "Complete the hook name for local state.",
   "const [count, setCount] = ___(0);",
   "useState",
   "useState returns the current state and its setter."
  ],
  [
   "Which option would you use to hold a mutable value across renders without triggering an update?",
   "",
   "useRef|useSyncExternalStore|useReducer|useEffect",
   "Use useRef to hold a mutable value across renders without triggering an update."
  ],
  [
   "Which option would you use to synchronize with an external system after a commit?",
   "",
   "useEffect|useDeferredValue|useContext|useSyncExternalStore",
   "Use useEffect to synchronize with an external system after a commit."
  ],
  [
   "Which option would you use to group siblings without adding a DOM element?",
   "",
   "Fragment|Profiler|createPortal|memo",
   "Use Fragment to group siblings without adding a DOM element."
  ],
  [
   "Which option would you use to define a context for provider and consumer components?",
   "",
   "createContext|memo|StrictMode|createRoot",
   "Use createContext to define a context for provider and consumer components."
  ],
  [
   "Which option would you use to read the nearest matching provider value?",
   "",
   "useContext|useMemo|useTransition|useDeferredValue",
   "Use useContext to read the nearest matching provider value."
  ],
  [
   "Which option would you use to generate IDs for accessible label associations?",
   "",
   "useId|useSyncExternalStore|useMemo|useContext",
   "Use useId to generate IDs for accessible label associations."
  ],
  [
   "Which option would you use to cache the result of a calculation between renders?",
   "",
   "useMemo|useContext|useDeferredValue|useTransition",
   "Use useMemo to cache the result of a calculation between renders."
  ],
  [
   "Which option would you use to initialize a client root in an empty container?",
   "",
   "createRoot|Suspense|hydrateRoot|cloneElement",
   "Use createRoot to initialize a client root in an empty container."
  ],
  [
   "Which option would you use to handle a button press?",
   "",
   "onClick|renderToPipeableStream|useDebugValue|effect cleanup",
   "onClick — handle a button press."
  ],
  [
   "Which option would you use to receive nested JSX?",
   "",
   "children|onClick|Error boundary|startTransition",
   "children — receive nested JSX."
  ],
  [
   "Which option would you use to set the CSS class in JSX?",
   "",
   "className|useOptimistic|effect cleanup|preventDefault",
   "className — set the CSS class in JSX."
  ],
  [
   "Which option would you use to set an uncontrolled input initially?",
   "",
   "defaultValue|useImperativeHandle|useInsertionEffect|className",
   "defaultValue — set an uncontrolled input initially."
  ],
  [
   "Which option would you use to stop native form submission?",
   "",
   "preventDefault|className|startTransition|Error boundary",
   "preventDefault — stop native form submission."
  ],
  [
   "How do you apply two increments from the same handler?",
   "setCount(count + 1);\nsetCount(count + 1);",
   "Use setCount(c => c + 1) twice|Call the same code twice more|Assign count++ directly",
   "Each updater receives the preceding queued value."
  ],
  [
   "Which option would you use to defer updating a particular rendered value?",
   "",
   "useDeferredValue|useTransition|useCallback|useReducer",
   "Use useDeferredValue to defer updating a particular rendered value."
  ],
  [
   "Which option would you use to display fallback content while a child suspends?",
   "",
   "Suspense|cloneElement|Fragment|createRoot",
   "Use Suspense to display fallback content while a child suspends."
  ],
  [
   "Which option would you use to measure rendering performance for a subtree?",
   "",
   "Profiler|cloneElement|createPortal|Suspense",
   "Use Profiler to measure rendering performance for a subtree."
  ],
  [
   "Which option would you use to render children into a different DOM container?",
   "",
   "createPortal|StrictMode|cloneElement|Profiler",
   "Use createPortal to render children into a different DOM container."
  ],
  [
   "Which option would you use to mark nonurgent updates and track their pending state?",
   "",
   "useTransition|useSyncExternalStore|useEffect|useContext",
   "Use useTransition to mark nonurgent updates and track their pending state."
  ],
  [
   "Which option would you use to allow skipping a component render when props are unchanged?",
   "",
   "memo|Fragment|Profiler|StrictMode",
   "Use memo to allow skipping a component render when props are unchanged."
  ],
  [
   "Which option would you use to subscribe to an external store through a snapshot function?",
   "",
   "useSyncExternalStore|useRef|useDeferredValue|useId",
   "Use useSyncExternalStore to subscribe to an external store through a snapshot function."
  ],
  [
   "Which option would you use to cache a function identity across renders?",
   "",
   "useCallback|useEffect|useDeferredValue|useLayoutEffect",
   "Use useCallback to cache a function identity across renders."
  ],
  [
   "Which option would you use to derive the next local state using a reducer and actions?",
   "",
   "useReducer|useDeferredValue|useSyncExternalStore|useId",
   "Use useReducer to derive the next local state using a reducer and actions."
  ],
  [
   "Which option would you use to attach React to existing server-rendered HTML?",
   "",
   "hydrateRoot|memo|Fragment|Suspense",
   "Use hydrateRoot to attach React to existing server-rendered HTML."
  ],
  [
   "Which option would you use to measure layout before the browser repaints?",
   "",
   "useLayoutEffect|useSyncExternalStore|useCallback|useContext",
   "Use useLayoutEffect to measure layout before the browser repaints."
  ],
  [
   "Which option would you use to enable additional development checks?",
   "",
   "StrictMode|Suspense|createPortal|hydrateRoot",
   "Use StrictMode to enable additional development checks."
  ],
  [
   "Which option would you use to defer loading a component module until its first render?",
   "",
   "lazy|hydrateRoot|createContext|StrictMode",
   "Use lazy to defer loading a component module until its first render."
  ],
  [
   "Which option would you use to create a modified copy of an existing React element?",
   "",
   "cloneElement|Profiler|createRoot|createPortal",
   "Use cloneElement to create a modified copy of an existing React element."
  ],
  [
   "You need to show fallback UI after a descendant render exception. Which option fits?",
   "",
   "Error boundary|flushSync|useEffectEvent|key change",
   "Error boundary — show fallback UI after a descendant render exception."
  ],
  [
   "What is the purpose of useImperativeHandle in this context?",
   "",
   "customize a handle exposed through a ref|label a custom hook in DevTools|inject styles before layout effects|unsubscribe before resubscribing after dependencies change",
   "useImperativeHandle — customize a handle exposed through a ref."
  ],
  [
   "You need to inject styles before layout effects. Which option fits?",
   "",
   "useInsertionEffect|renderToPipeableStream|effect cleanup|startTransition",
   "useInsertionEffect — inject styles before layout effects."
  ],
  [
   "Which option lets you label a custom hook in DevTools?",
   "",
   "useDebugValue|AbortController|flushSync|effect cleanup",
   "useDebugValue — label a custom hook in DevTools."
  ],
  [
   "What is the purpose of useOptimistic in this context?",
   "",
   "display expected state while a mutation runs|mark nonurgent updates outside a component without a hook|derive state from an action result|force a synchronous DOM update for integration code",
   "useOptimistic — display expected state while a mutation runs."
  ],
  [
   "Which option lets you derive state from an action result?",
   "",
   "useActionState|useEffectEvent|flushSync|startTransition",
   "useActionState — derive state from an action result."
  ],
  [
   "You need to read pending status in a child of a form. Which option fits?",
   "",
   "useFormStatus|useInsertionEffect|renderToPipeableStream|functional updater",
   "useFormStatus — read pending status in a child of a form."
  ],
  [
   "What is the purpose of flushSync in this context?",
   "",
   "force a synchronous DOM update for integration code|show fallback UI after a descendant render exception|customize a handle exposed through a ref|derive state from an action result",
   "flushSync — force a synchronous DOM update for integration code."
  ],
  [
   "You need to cancel a stale fetch during cleanup. Which option fits?",
   "",
   "AbortController|key change|effect cleanup|renderToPipeableStream",
   "AbortController — cancel a stale fetch during cleanup."
  ],
  [
   "Which option lets you derive the next queued state from its predecessor?",
   "",
   "functional updater|useFormStatus|useDebugValue|useActionState",
   "functional updater — derive the next queued state from its predecessor."
  ],
  [
   "What is the purpose of key change in this context?",
   "",
   "reset local component state by replacing identity|derive state from an action result|force a synchronous DOM update for integration code|derive the next queued state from its predecessor",
   "key change — reset local component state by replacing identity."
  ],
  [
   "Which option lets you unsubscribe before resubscribing after dependencies change?",
   "",
   "effect cleanup|useDebugValue|useFormStatus|AbortController",
   "effect cleanup — unsubscribe before resubscribing after dependencies change."
  ],
  [
   "You need to stream server HTML to Node. Which option fits?",
   "",
   "renderToPipeableStream|AbortController|effect cleanup|Error boundary",
   "renderToPipeableStream — stream server HTML to Node."
  ],
  [
   "What is the purpose of useEffectEvent in this context?",
   "",
   "read current props in nonreactive logic called from an effect|reset local component state by replacing identity|read pending status in a child of a form|derive the next queued state from its predecessor",
   "useEffectEvent — read current props in nonreactive logic called from an effect."
  ],
  [
   "You need to mark nonurgent updates outside a component without a hook. Which option fits?",
   "",
   "startTransition|Error boundary|key change|flushSync",
   "startTransition — mark nonurgent updates outside a component without a hook."
  ]
 ],
 [
  [
   "Keep every department, including those with no employees.",
   "FROM departments d ___ employees e\nON d.id = e.dept_id",
   "LEFT JOIN|INNER JOIN|CROSS JOIN",
   "LEFT JOIN preserves unmatched rows from the left table."
  ],
  [
   "Which option would you use to sort the final result rows?",
   "",
   "ORDER BY|CROSS JOIN|IS NULL|GROUP BY",
   "Use ORDER BY to sort the final result rows."
  ],
  [
   "Which option would you use to count rows even when all selected values are null?",
   "",
   "COUNT(*)|COALESCE(x,y)|MAX(x)|DENSE_RANK()",
   "Use COUNT(*) to count rows even when all selected values are null."
  ],
  [
   "Which option would you use to find the greatest non-null value?",
   "",
   "MAX(x)|ROW_NUMBER()|SUM(x)|LAG(x)",
   "Use MAX(x) to find the greatest non-null value."
  ],
  [
   "Which option would you use to add non-null values of x?",
   "",
   "SUM(x)|MAX(x)|MIN(x)|COALESCE(x,y)",
   "Use SUM(x) to add non-null values of x."
  ],
  [
   "Which option would you use to test an inclusive interval?",
   "",
   "BETWEEN|INNER JOIN|GROUP BY|LIKE",
   "Use BETWEEN to test an inclusive interval."
  ],
  [
   "Which option would you use to filter input rows before aggregation?",
   "",
   "WHERE|UNION ALL|GROUP BY|LIKE",
   "Use WHERE to filter input rows before aggregation."
  ],
  [
   "Which option would you use to eliminate duplicate projected rows in a SELECT?",
   "",
   "DISTINCT|INNER JOIN|EXISTS|GROUP BY",
   "Use DISTINCT to eliminate duplicate projected rows in a SELECT."
  ],
  [
   "Which option would you use to find the smallest non-null value?",
   "",
   "MIN(x)|SUM(x)|DENSE_RANK()|COUNT(*)",
   "Use MIN(x) to find the smallest non-null value."
  ],
  [
   "Which option would you use to append two compatible query results and keep duplicates?",
   "",
   "UNION ALL|ORDER BY|WHERE|IS NULL",
   "Use UNION ALL to append two compatible query results and keep duplicates."
  ],
  [
   "Which option would you use to change existing rows?",
   "",
   "UPDATE|INTERSECT|INSERT|CUME_DIST",
   "UPDATE — change existing rows."
  ],
  [
   "Which option would you use to remove selected rows?",
   "",
   "DELETE|INTERSECT|CUME_DIST|UNION",
   "DELETE — remove selected rows."
  ],
  [
   "Which option would you use to add new rows?",
   "",
   "INSERT|DELETE|INTERSECT|ALTER TABLE",
   "INSERT — add new rows."
  ],
  [
   "Which option would you use to modify a table definition?",
   "",
   "ALTER TABLE|WITH RECURSIVE|ROWS|RANGE",
   "ALTER TABLE — modify a table definition."
  ],
  [
   "Which option would you use to cap rows returned in MySQL?",
   "",
   "LIMIT|FOR UPDATE|ROLLUP|NOT EXISTS",
   "LIMIT — cap rows returned in MySQL."
  ],
  [
   "Which clause filters groups after aggregation?",
   "SELECT dept, COUNT(*) FROM employee\nGROUP BY dept ___ COUNT(*) > 3;",
   "HAVING|WHERE|ORDER BY",
   "HAVING filters aggregated groups."
  ],
  [
   "Complete the subquery to find salaries above the average.",
   "SELECT * FROM employee WHERE salary >\n(SELECT ___(salary) FROM employee);",
   "AVG",
   "AVG calculates the mean of non-null values."
  ],
  [
   "Which option would you use to count different non-null values of x?",
   "",
   "COUNT(DISTINCT x)|MAX(x)|LAG(x)|COALESCE(x,y)",
   "Use COUNT(DISTINCT x) to count different non-null values of x."
  ],
  [
   "Which option would you use to check whether a subquery produces any rows?",
   "",
   "EXISTS|DISTINCT|CROSS JOIN|BETWEEN",
   "Use EXISTS to check whether a subquery produces any rows."
  ],
  [
   "Which option would you use to assign tied positions without gaps?",
   "",
   "DENSE_RANK()|COUNT(DISTINCT x)|MIN(x)|COALESCE(x,y)",
   "Use DENSE_RANK() to assign tied positions without gaps."
  ],
  [
   "Which option would you use to return null when both arguments are equal and x otherwise?",
   "",
   "NULLIF(x,y)|RANK()|MAX(x)|LAG(x)",
   "Use NULLIF(x,y) to return null when both arguments are equal and x otherwise."
  ],
  [
   "Which option would you use to return the first non-null argument?",
   "",
   "COALESCE(x,y)|COUNT(DISTINCT x)|RANK()|NULLIF(x,y)",
   "Use COALESCE(x,y) to return the first non-null argument."
  ],
  [
   "Which option would you use to form groups for aggregate calculations?",
   "",
   "GROUP BY|EXISTS|INNER JOIN|DISTINCT",
   "Use GROUP BY to form groups for aggregate calculations."
  ],
  [
   "Which option would you use to assign unique sequential positions within a window?",
   "",
   "ROW_NUMBER()|MAX(x)|NULLIF(x,y)|MIN(x)",
   "Use ROW_NUMBER() to assign unique sequential positions within a window."
  ],
  [
   "Which option would you use to assign tied positions with gaps?",
   "",
   "RANK()|MIN(x)|NULLIF(x,y)|COUNT(*)",
   "Use RANK() to assign tied positions with gaps."
  ],
  [
   "Which option would you use to test for a missing value?",
   "",
   "IS NULL|LIKE|ORDER BY|GROUP BY",
   "Use IS NULL to test for a missing value."
  ],
  [
   "Which option would you use to access the previous ordered row by default?",
   "",
   "LAG(x)|MAX(x)|MIN(x)|ROW_NUMBER()",
   "Use LAG(x) to access the previous ordered row by default."
  ],
  [
   "Which option would you use to match a pattern containing percent wildcards?",
   "",
   "LIKE|WHERE|UNION ALL|GROUP BY",
   "Use LIKE to match a pattern containing percent wildcards."
  ],
  [
   "Which option would you use to form every possible pair of rows?",
   "",
   "CROSS JOIN|IS NULL|WHERE|LIKE",
   "Use CROSS JOIN to form every possible pair of rows."
  ],
  [
   "Which option would you use to return only pairs satisfying a join condition?",
   "",
   "INNER JOIN|IS NULL|DISTINCT|CROSS JOIN",
   "Use INNER JOIN to return only pairs satisfying a join condition."
  ],
  [
   "You need to read a later row without a self join. Which option fits?",
   "",
   "LEAD|FOR UPDATE|NTILE|ROLLUP",
   "LEAD — read a later row without a self join."
  ],
  [
   "What is the purpose of NTILE in this context?",
   "",
   "divide ordered rows into numbered buckets|combine compatible queries while eliminating duplicates|walk a hierarchy using a recursive CTE|avoid waiting on rows held by other workers",
   "NTILE — divide ordered rows into numbered buckets."
  ],
  [
   "You need to normalize rank using partition size minus one. Which option fits?",
   "",
   "PERCENT_RANK|NOT EXISTS|ROLLUP|WITH RECURSIVE",
   "PERCENT_RANK — normalize rank using partition size minus one."
  ],
  [
   "Which option lets you measure the fraction preceding or tied with this row?",
   "",
   "CUME_DIST|FOR UPDATE|LEAD|WITH RECURSIVE",
   "CUME_DIST — measure the fraction preceding or tied with this row."
  ],
  [
   "What is the purpose of PARTITION BY in this context?",
   "",
   "restart window calculations per group|measure the fraction preceding or tied with this row|walk a hierarchy using a recursive CTE|read a later row without a self join",
   "PARTITION BY — restart window calculations per group."
  ],
  [
   "Which option lets you define a window frame using physical offsets?",
   "",
   "ROWS|NTILE|RANGE|ROLLUP",
   "ROWS — define a window frame using physical offsets."
  ],
  [
   "You need to define a frame using ordering values. Which option fits?",
   "",
   "RANGE|PARTITION BY|NTILE|EXPLAIN ANALYZE",
   "RANGE — define a frame using ordering values."
  ],
  [
   "What is the purpose of WITH RECURSIVE in this context?",
   "",
   "walk a hierarchy using a recursive CTE|normalize rank using partition size minus one|define a frame using ordering values|define a window frame using physical offsets",
   "WITH RECURSIVE — walk a hierarchy using a recursive CTE."
  ],
  [
   "You need to find parents with no matching child safely with nullable keys. Which option fits?",
   "",
   "NOT EXISTS|CUME_DIST|LEAD|RANGE",
   "NOT EXISTS — find parents with no matching child safely with nullable keys."
  ],
  [
   "Which option lets you inspect actual iterator timings in MySQL?",
   "",
   "EXPLAIN ANALYZE|ROWS|ROLLUP|PERCENT_RANK",
   "EXPLAIN ANALYZE — inspect actual iterator timings in MySQL."
  ],
  [
   "What is the purpose of FOR UPDATE in this context?",
   "",
   "lock selected rows for later modification|avoid waiting on rows held by other workers|divide ordered rows into numbered buckets|inspect actual iterator timings in MySQL",
   "FOR UPDATE — lock selected rows for later modification."
  ],
  [
   "Which option lets you avoid waiting on rows held by other workers?",
   "",
   "SKIP LOCKED|EXPLAIN ANALYZE|UNION|ROLLUP",
   "SKIP LOCKED — avoid waiting on rows held by other workers."
  ],
  [
   "You need to produce hierarchical subtotals. Which option fits?",
   "",
   "ROLLUP|RANGE|EXPLAIN ANALYZE|UNION",
   "ROLLUP — produce hierarchical subtotals."
  ],
  [
   "What is the purpose of UNION in this context?",
   "",
   "combine compatible queries while eliminating duplicates|produce hierarchical subtotals|divide ordered rows into numbered buckets|lock selected rows for later modification",
   "UNION — combine compatible queries while eliminating duplicates."
  ],
  [
   "You need to retain distinct rows present in both queries. Which option fits?",
   "",
   "INTERSECT|NOT EXISTS|FOR UPDATE|PERCENT_RANK",
   "INTERSECT — retain distinct rows present in both queries."
  ]
 ],
 [
  [
   "What is the output?",
   "console.log(typeof []);",
   "object|array|list",
   "Arrays are objects. Use Array.isArray for an array check."
  ],
  [
   "Complete the method to double each value.",
   "const result = [1,2,3].___(x => x * 2);",
   "map",
   "map creates a new array from returned values."
  ],
  [
   "Which option would you use to produce an array of all matching elements?",
   "",
   "filter|every|findIndex|some",
   "Use filter to produce an array of all matching elements."
  ],
  [
   "Which option would you use to check whether all elements pass a test?",
   "",
   "every|splice|find|reduce",
   "Use every to check whether all elements pass a test."
  ],
  [
   "Which option would you use to serialize a value into JSON text?",
   "",
   "JSON.stringify|Number.isNaN|Promise.any|JSON.parse",
   "Use JSON.stringify to serialize a value into JSON text."
  ],
  [
   "Which option would you use to read a JSON string into a JavaScript value?",
   "",
   "JSON.parse|JSON.stringify|Object.freeze|Promise.race",
   "Use JSON.parse to read a JSON string into a JavaScript value."
  ],
  [
   "Which option would you use to check whether a value is an array across realms?",
   "",
   "Array.isArray|JSON.parse|Number.isNaN|Promise.race",
   "Use Array.isArray to check whether a value is an array across realms."
  ],
  [
   "Which option would you use to return the first matching element?",
   "",
   "find|some|slice|splice",
   "Use find to return the first matching element."
  ],
  [
   "Which option would you use to list own enumerable string keys?",
   "",
   "Object.keys|Promise.any|Promise.race|Number.isNaN",
   "Use Object.keys to list own enumerable string keys."
  ],
  [
   "Which option would you use to convert elements into a string using a separator?",
   "",
   "join|flat|findIndex|reduce",
   "Use join to convert elements into a string using a separator."
  ],
  [
   "Which option would you use to prevent variable reassignment?",
   "",
   "const|Proxy|Map|let",
   "const — prevent variable reassignment."
  ],
  [
   "Which option would you use to declare a reassignable block variable?",
   "",
   "let|queueMicrotask|Symbol.iterator|Reflect.get",
   "let — declare a reassignable block variable."
  ],
  [
   "Which option would you use to store unique values?",
   "",
   "Set|Promise.allSettled|queueMicrotask|Symbol.asyncIterator",
   "Set — store unique values."
  ],
  [
   "Which option would you use to associate object identities with values?",
   "",
   "Map|AbortController|Reflect.get|Promise.reject",
   "Map — associate object identities with values."
  ],
  [
   "Which option would you use to inspect a primitive type?",
   "",
   "typeof|Proxy|const|WeakMap",
   "typeof — inspect a primitive type."
  ],
  [
   "Which value prints first?",
   "Promise.resolve().then(()=>console.log(1));\nconsole.log(2);",
   "2|1|Neither",
   "Promise callbacks run after synchronous statements."
  ],
  [
   "Which option would you use to check for numeric NaN without coercion?",
   "",
   "Number.isNaN|Array.isArray|JSON.parse|JSON.stringify",
   "Use Number.isNaN to check for numeric NaN without coercion."
  ],
  [
   "Which option would you use to copy a range without mutating the input?",
   "",
   "slice|filter|flat|some",
   "Use slice to copy a range without mutating the input."
  ],
  [
   "Which option would you use to fulfill with the first successful result despite earlier rejections?",
   "",
   "Promise.any|Number.isNaN|JSON.parse|Promise.race",
   "Use Promise.any to fulfill with the first successful result despite earlier rejections."
  ],
  [
   "Which option would you use to produce an array of transformed elements?",
   "",
   "map|findIndex|filter|splice",
   "Use map to produce an array of transformed elements."
  ],
  [
   "Which option would you use to combine values into an accumulator?",
   "",
   "reduce|slice|find|filter",
   "Use reduce to combine values into an accumulator."
  ],
  [
   "Which option would you use to collect every fulfillment and rejection as status objects?",
   "",
   "Promise.allSettled|Promise.race|Array.isArray|Promise.all",
   "Use Promise.allSettled to collect every fulfillment and rejection as status objects."
  ],
  [
   "Which option would you use to return the index of the first element passing a predicate?",
   "",
   "findIndex|reduce|find|flat",
   "Use findIndex to return the index of the first element passing a predicate."
  ],
  [
   "Which option would you use to list own enumerable string-keyed pairs?",
   "",
   "Object.entries|Promise.all|Promise.race|Promise.allSettled",
   "Use Object.entries to list own enumerable string-keyed pairs."
  ],
  [
   "Which option would you use to remove and insert elements in place at an index?",
   "",
   "splice|reduce|join|some",
   "Use splice to remove and insert elements in place at an index."
  ],
  [
   "Which option would you use to adopt the first settled outcome regardless of success?",
   "",
   "Promise.race|Array.isArray|Number.isNaN|Object.entries",
   "Use Promise.race to adopt the first settled outcome regardless of success."
  ],
  [
   "Which option would you use to prevent changes to own data properties without recursively freezing children?",
   "",
   "Object.freeze|Promise.race|Object.keys|Promise.allSettled",
   "Use Object.freeze to prevent changes to own data properties without recursively freezing children."
  ],
  [
   "Which option would you use to check whether at least one element passes a test?",
   "",
   "some|every|filter|flat",
   "Use some to check whether at least one element passes a test."
  ],
  [
   "Which option would you use to collect all results in input order or reject on first failure?",
   "",
   "Promise.all|Number.isNaN|JSON.parse|Promise.any",
   "Use Promise.all to collect all results in input order or reject on first failure."
  ],
  [
   "Which option would you use to reduce array nesting by one level by default?",
   "",
   "flat|splice|slice|reduce",
   "Use flat to reduce array nesting by one level by default."
  ],
  [
   "You need to schedule work after this stack before the next task. Which option fits?",
   "",
   "queueMicrotask|WeakMap|Promise.reject|Object.is",
   "queueMicrotask — schedule work after this stack before the next task."
  ],
  [
   "What is the purpose of structuredClone in this context?",
   "",
   "copy supported cyclic data graphs|schedule work after this stack before the next task|cancel a pending fetch|create a rejected promise with a specified reason",
   "structuredClone — copy supported cyclic data graphs."
  ],
  [
   "You need to attach metadata without retaining object keys. Which option fits?",
   "",
   "WeakMap|Object.create|Promise.resolve|Object.is",
   "WeakMap — attach metadata without retaining object keys."
  ],
  [
   "Which option lets you intercept object operations?",
   "",
   "Proxy|Symbol.asyncIterator|Promise.reject|AbortController",
   "Proxy — intercept object operations."
  ],
  [
   "What is the purpose of Reflect.get in this context?",
   "",
   "forward property reads with a specified receiver|specify enumerability and writability|keep each outcome even after failures|distinguish positive zero from negative zero in equality",
   "Reflect.get — forward property reads with a specified receiver."
  ],
  [
   "Which option lets you customize synchronous for-of traversal?",
   "",
   "Symbol.iterator|Reflect.get|Promise.reject|Promise.allSettled",
   "Symbol.iterator — customize synchronous for-of traversal."
  ],
  [
   "You need to customize for-await traversal. Which option fits?",
   "",
   "Symbol.asyncIterator|Promise.reject|queueMicrotask|Promise.resolve",
   "Symbol.asyncIterator — customize for-await traversal."
  ],
  [
   "What is the purpose of Promise.resolve in this context?",
   "",
   "assimilate a thenable|customize synchronous for-of traversal|attach metadata without retaining object keys|cancel a pending fetch",
   "Promise.resolve — assimilate a thenable."
  ],
  [
   "You need to cancel a pending fetch. Which option fits?",
   "",
   "AbortController|Object.is|Reflect.get|Proxy",
   "AbortController — cancel a pending fetch."
  ],
  [
   "Which option lets you distinguish positive zero from negative zero in equality?",
   "",
   "Object.is|Function.bind|structuredClone|WeakMap",
   "Object.is — distinguish positive zero from negative zero in equality."
  ],
  [
   "What is the purpose of Object.create in this context?",
   "",
   "create an object with a specified prototype|specify enumerability and writability|distinguish positive zero from negative zero in equality|assimilate a thenable",
   "Object.create — create an object with a specified prototype."
  ],
  [
   "Which option lets you specify enumerability and writability?",
   "",
   "Object.defineProperty|AbortController|Promise.allSettled|Promise.resolve",
   "Object.defineProperty — specify enumerability and writability."
  ],
  [
   "You need to produce a new function with a fixed receiver. Which option fits?",
   "",
   "Function.bind|structuredClone|Promise.reject|Object.is",
   "Function.bind — produce a new function with a fixed receiver."
  ],
  [
   "What is the purpose of Promise.allSettled in this context?",
   "",
   "keep each outcome even after failures|cancel a pending fetch|customize for-await traversal|customize synchronous for-of traversal",
   "Promise.allSettled — keep each outcome even after failures."
  ],
  [
   "You need to create a rejected promise with a specified reason. Which option fits?",
   "",
   "Promise.reject|Proxy|AbortController|Symbol.iterator",
   "Promise.reject — create a rejected promise with a specified reason."
  ]
 ],
 [
  [
   "Which annotation combines a controller and response body handling?",
   "",
   "@RestController|@Service|@Repository",
   "RestController writes returned data into the response body."
  ],
  [
   "Name the Spring annotation for a GET route.",
   "@___(\"/skills\")\npublic List<Skill> skills() { ... }",
   "GetMapping",
   "GetMapping maps HTTP GET requests to the method."
  ],
  [
   "Which option would you use to bind a query parameter?",
   "",
   "@RequestParam|@PutMapping|@PathVariable|@RequestHeader",
   "Use @RequestParam to bind a query parameter."
  ],
  [
   "Which option would you use to bind an HTTP header?",
   "",
   "@RequestHeader|@RequestParam|@PathVariable|@DeleteMapping",
   "Use @RequestHeader to bind an HTTP header."
  ],
  [
   "Which option would you use to mark a persistence component for exception translation?",
   "",
   "@Repository|@SpringBootTest|@Bean|@Transactional",
   "Use @Repository to mark a persistence component for exception translation."
  ],
  [
   "Which option would you use to inject a property placeholder into a field?",
   "",
   "@Value|@Bean|@Repository|@Profile",
   "Use @Value to inject a property placeholder into a field."
  ],
  [
   "Which option would you use to map a PUT request?",
   "",
   "@PutMapping|@PathVariable|@RequestBody|@RestControllerAdvice",
   "Use @PutMapping to map a PUT request."
  ],
  [
   "Which option would you use to extract a URI template segment?",
   "",
   "@PathVariable|@RequestHeader|@RequestBody|@ResponseStatus",
   "Use @PathVariable to extract a URI template segment."
  ],
  [
   "Which option would you use to map a POST request?",
   "",
   "@PostMapping|@ResponseStatus|@PutMapping|@RequestHeader",
   "Use @PostMapping to map a POST request."
  ],
  [
   "Which option would you use to bind a request payload to a method parameter?",
   "",
   "@RequestBody|@PathVariable|@PostMapping|@PatchMapping",
   "Use @RequestBody to bind a request payload to a method parameter."
  ],
  [
   "Which option would you use to mark business logic?",
   "",
   "@Service|@ConditionalOnMissingBean|@EntityGraph|@ResponseBody",
   "@Service — mark business logic."
  ],
  [
   "Which option would you use to register a generic scanned bean?",
   "",
   "@Component|@RestControllerAdvice|@PreAuthorize|@ConditionalOnMissingBean",
   "@Component — register a generic scanned bean."
  ],
  [
   "Which option would you use to request dependency injection on a setter?",
   "",
   "@Autowired|@EntityGraph|@DataJpaTest|@Version",
   "@Autowired — request dependency injection on a setter."
  ],
  [
   "Which option would you use to trigger request body validation?",
   "",
   "@Valid|@ConditionalOnProperty|@TransactionalEventListener|@Service",
   "@Valid — trigger request body validation."
  ],
  [
   "Which option would you use to serialize a method result into the response?",
   "",
   "@ResponseBody|NESTED|@Component|@Valid",
   "@ResponseBody — serialize a method result into the response."
  ],
  [
   "By default, which exception rolls back a Spring transaction when it escapes a transactional method?",
   "",
   "RuntimeException|IOException|SQLException",
   "The default rollback policy covers unchecked exceptions and errors."
  ],
  [
   "Which option would you use to declare a fixed HTTP response status?",
   "",
   "@ResponseStatus|@RequestParam|@PathVariable|@ExceptionHandler",
   "Use @ResponseStatus to declare a fixed HTTP response status."
  ],
  [
   "Which option would you use to load a Boot application context in an integration test?",
   "",
   "@SpringBootTest|@Repository|@Transactional|@Value",
   "Use @SpringBootTest to load a Boot application context in an integration test."
  ],
  [
   "Which option would you use to identify a class that defines bean factories?",
   "",
   "@Configuration|@Bean|@Value|@Transactional",
   "Use @Configuration to identify a class that defines bean factories."
  ],
  [
   "Which option would you use to prefer one candidate for single-valued injection?",
   "",
   "@Primary|@Value|@Profile|@SpringBootTest",
   "Use @Primary to prefer one candidate for single-valued injection."
  ],
  [
   "Which option would you use to declare transaction boundaries?",
   "",
   "@Transactional|@Qualifier|@Bean|@Primary",
   "Use @Transactional to declare transaction boundaries."
  ],
  [
   "Which option would you use to declare a periodic task?",
   "",
   "@Scheduled|@Configuration|@WebMvcTest|@Value",
   "Use @Scheduled to declare a periodic task."
  ],
  [
   "Which option would you use to apply shared response-body exception handling across controllers?",
   "",
   "@RestControllerAdvice|@PatchMapping|@PathVariable|@RequestParam",
   "Use @RestControllerAdvice to apply shared response-body exception handling across controllers."
  ],
  [
   "Which option would you use to map an exception type to a handler method?",
   "",
   "@ExceptionHandler|@RequestBody|@PathVariable|@PatchMapping",
   "Use @ExceptionHandler to map an exception type to a handler method."
  ],
  [
   "Which option would you use to register a method return value as a managed object?",
   "",
   "@Bean|@Scheduled|@Value|@Transactional",
   "Use @Bean to register a method return value as a managed object."
  ],
  [
   "Which option would you use to condition registration on an active environment profile?",
   "",
   "@Profile|@Configuration|@Bean|@Scheduled",
   "Use @Profile to condition registration on an active environment profile."
  ],
  [
   "Which option would you use to narrow injection candidates using a label?",
   "",
   "@Qualifier|@SpringBootTest|@WebMvcTest|@Repository",
   "Use @Qualifier to narrow injection candidates using a label."
  ],
  [
   "Which option would you use to focus a test on the MVC web layer?",
   "",
   "@WebMvcTest|@Configuration|@Repository|@SpringBootTest",
   "Use @WebMvcTest to focus a test on the MVC web layer."
  ],
  [
   "Which option would you use to map a DELETE request?",
   "",
   "@DeleteMapping|@PutMapping|@RequestHeader|@ResponseStatus",
   "Use @DeleteMapping to map a DELETE request."
  ],
  [
   "Which option would you use to map a PATCH request?",
   "",
   "@PatchMapping|@DeleteMapping|@RequestHeader|@ResponseStatus",
   "Use @PatchMapping to map a PATCH request."
  ],
  [
   "You need to back off when a bean already exists. Which option fits?",
   "",
   "@ConditionalOnMissingBean|@DynamicPropertySource|@TransactionalEventListener|@CacheEvict",
   "@ConditionalOnMissingBean — back off when a bean already exists."
  ],
  [
   "What is the purpose of @ConditionalOnProperty in this context?",
   "",
   "enable configuration by a property value|centralize JSON error handling across controllers|check method permissions before invocation|detect conflicting JPA updates optimistically",
   "@ConditionalOnProperty — enable configuration by a property value."
  ],
  [
   "You need to test the persistence slice. Which option fits?",
   "",
   "@DataJpaTest|@EntityGraph|@RestControllerAdvice|@Version",
   "@DataJpaTest — test the persistence slice."
  ],
  [
   "Which option lets you bind grouped settings into a typed object?",
   "",
   "@ConfigurationProperties|MANDATORY|@DataJpaTest|@DynamicPropertySource",
   "@ConfigurationProperties — bind grouped settings into a typed object."
  ],
  [
   "What is the purpose of @TransactionalEventListener in this context?",
   "",
   "handle events after transaction commit by default|back off when a bean already exists|fail when no transaction exists|centralize JSON error handling across controllers",
   "@TransactionalEventListener — handle events after transaction commit by default."
  ],
  [
   "Which option lets you suspend an outer transaction and start an independent one?",
   "",
   "REQUIRES_NEW|@TransactionalEventListener|@CacheEvict|@ConfigurationProperties",
   "REQUIRES_NEW — suspend an outer transaction and start an independent one."
  ],
  [
   "You need to fail when no transaction exists. Which option fits?",
   "",
   "MANDATORY|@DataJpaTest|@EntityGraph|@TransactionalEventListener",
   "MANDATORY — fail when no transaction exists."
  ],
  [
   "What is the purpose of NESTED in this context?",
   "",
   "use a savepoint inside a supported transaction|back off when a bean already exists|handle events after transaction commit by default|detect conflicting JPA updates optimistically",
   "NESTED — use a savepoint inside a supported transaction."
  ],
  [
   "You need to detect conflicting JPA updates optimistically. Which option fits?",
   "",
   "@Version|@Retryable|@PreAuthorize|@EntityGraph",
   "@Version — detect conflicting JPA updates optimistically."
  ],
  [
   "Which option lets you customize the fetch plan for a repository query?",
   "",
   "@EntityGraph|@Version|@Retryable|@CacheEvict",
   "@EntityGraph — customize the fetch plan for a repository query."
  ],
  [
   "What is the purpose of @CacheEvict in this context?",
   "",
   "invalidate cached method results|test the persistence slice|suspend an outer transaction and start an independent one|customize the fetch plan for a repository query",
   "@CacheEvict — invalidate cached method results."
  ],
  [
   "Which option lets you check method permissions before invocation?",
   "",
   "@PreAuthorize|@EntityGraph|@TransactionalEventListener|MANDATORY",
   "@PreAuthorize — check method permissions before invocation."
  ],
  [
   "You need to centralize JSON error handling across controllers. Which option fits?",
   "",
   "@RestControllerAdvice|@ConditionalOnProperty|@DataJpaTest|@Retryable",
   "@RestControllerAdvice — centralize JSON error handling across controllers."
  ],
  [
   "What is the purpose of @Retryable in this context?",
   "",
   "request retries on a proxied invocation with Spring Retry enabled|centralize JSON error handling across controllers|enable configuration by a property value|invalidate cached method results",
   "@Retryable — request retries on a proxied invocation with Spring Retry enabled."
  ],
  [
   "You need to inject dynamic properties into a test context. Which option fits?",
   "",
   "@DynamicPropertySource|MANDATORY|@Retryable|@PreAuthorize",
   "@DynamicPropertySource — inject dynamic properties into a test context."
  ]
 ],
 [
  [
   "What describes the steps to build a Docker image?",
   "",
   "Dockerfile|Container ID|Volume",
   "A Dockerfile contains the build instructions."
  ],
  [
   "Complete the command to build from this directory.",
   "docker ___ -t skills .",
   "build",
   "docker build uses the specified build context."
  ],
  [
   "Which flag publishes container port 80 on host port 8080?",
   "",
   "-p 8080:80|-p 80:8080|--expose 8080",
   "Published ports use host port followed by container port."
  ],
  [
   "Which option would you use to request a graceful container shutdown?",
   "",
   "docker stop|docker push|docker logs|docker exec",
   "Use docker stop to request a graceful container shutdown."
  ],
  [
   "Which option would you use to publish an image to a registry?",
   "",
   "docker push|docker images|docker ps|docker inspect",
   "Use docker push to publish an image to a registry."
  ],
  [
   "Which option would you use to set the working directory for subsequent instructions?",
   "",
   "WORKDIR|ENTRYPOINT|ARG|USER",
   "Use WORKDIR to set the working directory for subsequent instructions."
  ],
  [
   "Which option would you use to copy build context files without extracting local tar archives?",
   "",
   "COPY|WORKDIR|USER|CMD",
   "Use COPY to copy build context files without extracting local tar archives."
  ],
  [
   "Which option would you use to list locally stored images?",
   "",
   "docker images|docker logs|docker rm|docker stop",
   "Use docker images to list locally stored images."
  ],
  [
   "Which option would you use to select the base image of a build stage?",
   "",
   "FROM|HEALTHCHECK|ENV|WORKDIR",
   "Use FROM to select the base image of a build stage."
  ],
  [
   "Which option would you use to list running containers by default?",
   "",
   "docker ps|docker rm|docker exec|docker stop",
   "Use docker ps to list running containers by default."
  ],
  [
   "Which option would you use to list both stopped and running containers?",
   "",
   "docker ps -a|bind mount|tmpfs mount|docker restart",
   "docker ps -a — list both stopped and running containers."
  ],
  [
   "Which option would you use to create another local image reference?",
   "",
   "docker tag|.dockerignore|--cpus|--cap-drop",
   "docker tag — create another local image reference."
  ],
  [
   "Which option would you use to assemble an image from a build context?",
   "",
   "docker build|multi-stage build|--init|cache mount",
   "docker build — assemble an image from a build context."
  ],
  [
   "Which option would you use to start a multi-service stack?",
   "",
   "docker compose up|--memory|BuildKit secret mount|docker buildx",
   "docker compose up — start a multi-service stack."
  ],
  [
   "Which option would you use to stop and start the same container?",
   "",
   "docker restart|multi-stage build|exec form|docker compose up",
   "docker restart — stop and start the same container."
  ],
  [
   "Which option would you use to set an environment variable that persists at runtime?",
   "",
   "ENV|RUN|COPY|ARG",
   "Use ENV to set an environment variable that persists at runtime."
  ],
  [
   "Which option would you use to choose the runtime user for subsequent commands?",
   "",
   "USER|ENV|FROM|ENTRYPOINT",
   "Use USER to choose the runtime user for subsequent commands."
  ],
  [
   "Which option would you use to provide default arguments for an exec-form entrypoint?",
   "",
   "CMD|WORKDIR|ARG|ENV",
   "Use CMD to provide default arguments for an exec-form entrypoint."
  ],
  [
   "Which option would you use to define a container health probe?",
   "",
   "HEALTHCHECK|COPY|EXPOSE|USER",
   "Use HEALTHCHECK to define a container health probe."
  ],
  [
   "Which option would you use to configure the main executable retained when arguments are supplied?",
   "",
   "ENTRYPOINT|EXPOSE|HEALTHCHECK|RUN",
   "Use ENTRYPOINT to configure the main executable retained when arguments are supplied."
  ],
  [
   "Which option would you use to fetch an image from a registry?",
   "",
   "docker pull|docker run|docker rm|docker exec",
   "Use docker pull to fetch an image from a registry."
  ],
  [
   "Which option would you use to launch a command in an existing running container?",
   "",
   "docker exec|docker push|docker stats|docker pull",
   "Use docker exec to launch a command in an existing running container."
  ],
  [
   "Which option would you use to stream container resource usage?",
   "",
   "docker stats|docker run|docker ps|docker push",
   "Use docker stats to stream container resource usage."
  ],
  [
   "Which option would you use to execute a command while building an image?",
   "",
   "RUN|WORKDIR|COPY|EXPOSE",
   "Use RUN to execute a command while building an image."
  ],
  [
   "Which option would you use to read captured container output?",
   "",
   "docker logs|docker ps|docker exec|docker images",
   "Use docker logs to read captured container output."
  ],
  [
   "Which option would you use to display low-level object configuration as JSON?",
   "",
   "docker inspect|docker logs|docker stats|docker ps",
   "Use docker inspect to display low-level object configuration as JSON."
  ],
  [
   "Which option would you use to delete a stopped container?",
   "",
   "docker rm|docker ps|docker run|docker stats",
   "Use docker rm to delete a stopped container."
  ],
  [
   "Which option would you use to declare a build-time parameter?",
   "",
   "ARG|CMD|WORKDIR|EXPOSE",
   "Use ARG to declare a build-time parameter."
  ],
  [
   "Which option would you use to create and start a new container from an image?",
   "",
   "docker run|docker rm|docker logs|docker stats",
   "Use docker run to create and start a new container from an image."
  ],
  [
   "Which option would you use to document an intended listening port without publishing it?",
   "",
   "EXPOSE|ENTRYPOINT|ARG|CMD",
   "Use EXPOSE to document an intended listening port without publishing it."
  ],
  [
   "You need to exclude build tools from the final runtime image. Which option fits?",
   "",
   "multi-stage build|tmpfs mount|digest pinning|docker buildx",
   "multi-stage build — exclude build tools from the final runtime image."
  ],
  [
   "What is the purpose of .dockerignore in this context?",
   "",
   "keep unwanted paths out of the build context|select immutable image content despite tag updates|keep temporary files in memory|reuse compiler downloads across builds",
   ".dockerignore — keep unwanted paths out of the build context."
  ],
  [
   "You need to select immutable image content despite tag updates. Which option fits?",
   "",
   "digest pinning|.dockerignore|cache mount|named volume",
   "digest pinning — select immutable image content despite tag updates."
  ],
  [
   "Which option lets you persist managed data across container replacement?",
   "",
   "named volume|multi-stage build|--cpus|digest pinning",
   "named volume — persist managed data across container replacement."
  ],
  [
   "What is the purpose of bind mount in this context?",
   "",
   "share a specific host directory|avoid a shell between Docker and the main process|keep temporary files in memory|exclude build tools from the final runtime image",
   "bind mount — share a specific host directory."
  ],
  [
   "Which option lets you keep temporary files in memory?",
   "",
   "tmpfs mount|multi-stage build|.dockerignore|BuildKit secret mount",
   "tmpfs mount — keep temporary files in memory."
  ],
  [
   "You need to prevent writes to the root filesystem. Which option fits?",
   "",
   "--read-only|BuildKit secret mount|multi-stage build|--cap-drop",
   "--read-only — prevent writes to the root filesystem."
  ],
  [
   "What is the purpose of --cap-drop in this context?",
   "",
   "remove Linux capabilities|persist managed data across container replacement|reuse compiler downloads across builds|bound container memory",
   "--cap-drop — remove Linux capabilities."
  ],
  [
   "You need to bound container memory. Which option fits?",
   "",
   "--memory|--init|--read-only|digest pinning",
   "--memory — bound container memory."
  ],
  [
   "Which option lets you limit available CPU time?",
   "",
   "--cpus|--memory|docker buildx|--init",
   "--cpus — limit available CPU time."
  ],
  [
   "What is the purpose of --init in this context?",
   "",
   "forward signals and reap orphaned children|share a specific host directory|keep temporary files in memory|remove Linux capabilities",
   "--init — forward signals and reap orphaned children."
  ],
  [
   "Which option lets you avoid a shell between Docker and the main process?",
   "",
   "exec form|--init|docker buildx|multi-stage build",
   "exec form — avoid a shell between Docker and the main process."
  ],
  [
   "You need to expose build credentials without baking them into layers. Which option fits?",
   "",
   "BuildKit secret mount|bind mount|named volume|--read-only",
   "BuildKit secret mount — expose build credentials without baking them into layers."
  ],
  [
   "What is the purpose of cache mount in this context?",
   "",
   "reuse compiler downloads across builds|remove Linux capabilities|drive builds for multiple architectures|bound container memory",
   "cache mount — reuse compiler downloads across builds."
  ],
  [
   "You need to drive builds for multiple architectures. Which option fits?",
   "",
   "docker buildx|cache mount|.dockerignore|--init",
   "docker buildx — drive builds for multiple architectures."
  ]
 ],
 [
  [
   "What does this print?",
   "printf(\"%d\", 7 / 2);",
   "3|3.5|4",
   "Integer division truncates toward zero."
  ],
  [
   "Supply the address operator.",
   "int x = 3; int *p = ___x;",
   "&",
   "The address operator returns a pointer to a variable."
  ],
  [
   "Which function releases a malloc allocation?",
   "",
   "free|delete|clear",
   "Call free exactly once when the allocated block is no longer needed."
  ],
  [
   "Which option would you use to disallow assignment through a qualified lvalue?",
   "",
   "const|break|volatile|enum",
   "Use const to disallow assignment through a qualified lvalue."
  ],
  [
   "Which option would you use to close a file stream?",
   "",
   "fclose|strchr|calloc|strlen",
   "Use fclose to close a file stream."
  ],
  [
   "Which option would you use to declare named integer constants?",
   "",
   "enum|static|extern|typedef",
   "Use enum to declare named integer constants."
  ],
  [
   "Which option would you use to count bytes before a string terminator?",
   "",
   "strlen|strcmp|memset|calloc",
   "Use strlen to count bytes before a string terminator."
  ],
  [
   "Which option would you use to open a file stream?",
   "",
   "fopen|fclose|strchr|malloc",
   "Use fopen to open a file stream."
  ],
  [
   "Which option would you use to measure an object size in bytes?",
   "",
   "sizeof|extern|union|typedef",
   "Use sizeof to measure an object size in bytes."
  ],
  [
   "Which option would you use to group independent named fields in one aggregate?",
   "",
   "struct|static|union|typedef",
   "Use struct to group independent named fields in one aggregate."
  ],
  [
   "Which option would you use to write formatted output?",
   "",
   "printf|_Atomic|va_copy|uintptr_t",
   "printf — write formatted output."
  ],
  [
   "Which option would you use to read formatted input?",
   "",
   "scanf|memcpy|flexible array member|_Alignof",
   "scanf — read formatted input."
  ],
  [
   "Which option would you use to denote a null pointer constant?",
   "",
   "NULL|uintptr_t|snprintf|_Alignof",
   "NULL — denote a null pointer constant."
  ],
  [
   "Which option would you use to leave the current function?",
   "",
   "return|ptrdiff_t|offsetof|restrict",
   "return — leave the current function."
  ],
  [
   "Which option would you use to convert a string to long with an end pointer?",
   "",
   "strtol|restrict|printf|flexible array member",
   "strtol — convert a string to long with an end pointer."
  ],
  [
   "Which option would you use to let multiple members share the same storage?",
   "",
   "union|const|break|continue",
   "Use union to let multiple members share the same storage."
  ],
  [
   "Which option would you use to copy a byte range safely even with overlap?",
   "",
   "memmove|fgets|memset|fopen",
   "Use memmove to copy a byte range safely even with overlap."
  ],
  [
   "Which option would you use to give an existing type an alias?",
   "",
   "typedef|const|break|struct",
   "Use typedef to give an existing type an alias."
  ],
  [
   "Which option would you use to find the first occurrence of a character in a string?",
   "",
   "strchr|strlen|realloc|memmove",
   "Use strchr to find the first occurrence of a character in a string."
  ],
  [
   "Which option would you use to allocate uninitialized heap storage?",
   "",
   "malloc|realloc|memset|strlen",
   "Use malloc to allocate uninitialized heap storage."
  ],
  [
   "Which option would you use to compare two null-terminated strings lexicographically?",
   "",
   "strcmp|malloc|fopen|fclose",
   "Use strcmp to compare two null-terminated strings lexicographically."
  ],
  [
   "Which option would you use to leave the innermost loop or switch?",
   "",
   "break|enum|union|continue",
   "Use break to leave the innermost loop or switch."
  ],
  [
   "Which option would you use to give a block variable lifetime across calls?",
   "",
   "static|sizeof|struct|extern",
   "Use static to give a block variable lifetime across calls."
  ],
  [
   "Which option would you use to declare a variable defined in another translation unit?",
   "",
   "extern|sizeof|break|volatile",
   "Use extern to declare a variable defined in another translation unit."
  ],
  [
   "Which option would you use to indicate that an object may change outside normal program flow?",
   "",
   "volatile|typedef|extern|static",
   "Use volatile to indicate that an object may change outside normal program flow."
  ],
  [
   "Which option would you use to read a bounded line from a stream?",
   "",
   "fgets|strchr|realloc|fclose",
   "Use fgets to read a bounded line from a stream."
  ],
  [
   "Which option would you use to allocate an array with all bytes set to zero?",
   "",
   "calloc|fgets|fopen|strchr",
   "Use calloc to allocate an array with all bytes set to zero."
  ],
  [
   "Which option would you use to resize an existing dynamic allocation?",
   "",
   "realloc|memmove|malloc|calloc",
   "Use realloc to resize an existing dynamic allocation."
  ],
  [
   "Which option would you use to fill a region with a repeated byte?",
   "",
   "memset|fclose|strcmp|strchr",
   "Use memset to fill a region with a repeated byte."
  ],
  [
   "Which option would you use to skip the remainder of a loop iteration?",
   "",
   "continue|volatile|const|struct",
   "Use continue to skip the remainder of a loop iteration."
  ],
  [
   "You need to promise restricted aliasing for accessed objects. Which option fits?",
   "",
   "restrict|snprintf|_Static_assert|setjmp",
   "restrict — promise restricted aliasing for accessed objects."
  ],
  [
   "What is the purpose of _Atomic in this context?",
   "",
   "declare a C11 atomic object|restore a saved execution context|represent a difference of pointers within one array|limit formatted output by destination capacity",
   "_Atomic — declare a C11 atomic object."
  ],
  [
   "You need to query a type alignment requirement. Which option fits?",
   "",
   "_Alignof|setjmp|va_start|va_copy",
   "_Alignof — query a type alignment requirement."
  ],
  [
   "Which option lets you compute a member byte offset?",
   "",
   "offsetof|flexible array member|uintptr_t|ptrdiff_t",
   "offsetof — compute a member byte offset."
  ],
  [
   "What is the purpose of size_t in this context?",
   "",
   "represent a sizeof result|declare a C11 atomic object|place a variable length tail after fixed struct fields|initialize variable argument traversal",
   "size_t — represent a sizeof result."
  ],
  [
   "Which option lets you represent a difference of pointers within one array?",
   "",
   "ptrdiff_t|offsetof|_Static_assert|uintptr_t",
   "ptrdiff_t — represent a difference of pointers within one array."
  ],
  [
   "You need to hold a converted void pointer for a round trip when supported. Which option fits?",
   "",
   "uintptr_t|ptrdiff_t|setjmp|snprintf",
   "uintptr_t — hold a converted void pointer for a round trip when supported."
  ],
  [
   "What is the purpose of memcpy in this context?",
   "",
   "copy a known byte count between disjoint buffers|represent a sizeof result|compute a member byte offset|query a type alignment requirement",
   "memcpy — copy a known byte count between disjoint buffers."
  ],
  [
   "You need to limit formatted output by destination capacity. Which option fits?",
   "",
   "snprintf|uintptr_t|va_copy|offsetof",
   "snprintf — limit formatted output by destination capacity."
  ],
  [
   "Which option lets you initialize variable argument traversal?",
   "",
   "va_start|va_copy|uintptr_t|snprintf",
   "va_start — initialize variable argument traversal."
  ],
  [
   "What is the purpose of va_copy in this context?",
   "",
   "duplicate a variable argument cursor|compute a member byte offset|query a type alignment requirement|restore a saved execution context",
   "va_copy — duplicate a variable argument cursor."
  ],
  [
   "Which option lets you save an execution context for a later jump?",
   "",
   "setjmp|_Static_assert|size_t|flexible array member",
   "setjmp — save an execution context for a later jump."
  ],
  [
   "You need to restore a saved execution context. Which option fits?",
   "",
   "longjmp|va_copy|size_t|ptrdiff_t",
   "longjmp — restore a saved execution context."
  ],
  [
   "What is the purpose of _Static_assert in this context?",
   "",
   "check a constant condition at compile time|place a variable length tail after fixed struct fields|promise restricted aliasing for accessed objects|copy a known byte count between disjoint buffers",
   "_Static_assert — check a constant condition at compile time."
  ],
  [
   "You need to place a variable length tail after fixed struct fields. Which option fits?",
   "",
   "flexible array member|va_copy|snprintf|restrict",
   "flexible array member — place a variable length tail after fixed struct fields."
  ]
 ],
 [
  [
   "Which container provides a resizable contiguous array of integers?",
   "",
   "std::vector<int>|std::list<int>|std::map<int,int>",
   "A vector stores its elements contiguously and grows on demand."
  ],
  [
   "Complete the copy-free, read-only reference parameter.",
   "void log(const string___ s);",
   "&",
   "A const reference avoids copying the string and prevents changes through that reference."
  ],
  [
   "Which option would you use to group names under a named scope?",
   "",
   "namespace|constexpr|explicit|template",
   "Use namespace to group names under a named scope."
  ],
  [
   "Which option would you use to require a member to override an inherited virtual method?",
   "",
   "override|constexpr|friend|noexcept",
   "Use override to require a member to override an inherited virtual method."
  ],
  [
   "Which option would you use to enable dynamic dispatch on a base member function?",
   "",
   "virtual|override|template|constexpr",
   "Use virtual to enable dynamic dispatch on a base member function."
  ],
  [
   "Which term matches this description?",
   "Provide a last-in first-out adapter.",
   "std::stack|std::weak_ptr|std::priority_queue|std::unordered_map",
   "std::stack — provide a last-in first-out adapter."
  ],
  [
   "Which option would you use to express a dedicated null pointer literal?",
   "",
   "nullptr|final|noexcept|decltype",
   "Use nullptr to express a dedicated null pointer literal."
  ],
  [
   "Which term matches this description?",
   "Provide a first-in first-out adapter.",
   "std::queue|std::multiset|std::priority_queue|std::stack",
   "std::queue — provide a first-in first-out adapter."
  ],
  [
   "Which term matches this description?",
   "Represent a fixed-size contiguous sequence with size in its type.",
   "std::array|std::priority_queue|std::weak_ptr|std::list",
   "std::array — represent a fixed-size contiguous sequence with size in its type."
  ],
  [
   "Which term matches this description?",
   "Store unique keys with associated values in sorted order.",
   "std::map|std::forward_list|std::unordered_map|std::queue",
   "std::map — store unique keys with associated values in sorted order."
  ],
  [
   "Which option would you use to own a mutable string?",
   "",
   "std::string|std::forward|std::optional|std::launder",
   "std::string — own a mutable string."
  ],
  [
   "Which option would you use to order a random access range?",
   "",
   "std::sort|std::string|std::condition_variable|std::shared_ptr",
   "std::sort — order a random access range."
  ],
  [
   "Which option would you use to return two values together?",
   "",
   "std::pair|std::condition_variable|std::launder|std::scoped_lock",
   "std::pair — return two values together."
  ],
  [
   "Which option would you use to prevent changes through a reference?",
   "",
   "const|std::pair|std::atomic|std::visit",
   "const — prevent changes through a reference."
  ],
  [
   "Which option would you use to deduce a variable type?",
   "",
   "auto|std::shared_ptr|std::optional|std::atomic",
   "auto — deduce a variable type."
  ],
  [
   "Which type expresses exclusive ownership?",
   "",
   "unique_ptr|shared_ptr|weak_ptr",
   "A unique_ptr owns its object exclusively and can transfer ownership by moving."
  ],
  [
   "Which option would you use to forbid further derivation from a class?",
   "",
   "final|virtual|override|explicit",
   "Use final to forbid further derivation from a class."
  ],
  [
   "Which term matches this description?",
   "Expose the largest element by default as the top.",
   "std::priority_queue|std::stack|std::map|std::list",
   "std::priority_queue — expose the largest element by default as the top."
  ],
  [
   "Which option would you use to allow a function to participate in constant expressions?",
   "",
   "constexpr|noexcept|override|namespace",
   "Use constexpr to allow a function to participate in constant expressions."
  ],
  [
   "Which option would you use to declare that exceptions cannot escape a function?",
   "",
   "noexcept|constexpr|nullptr|override",
   "Use noexcept to declare that exceptions cannot escape a function."
  ],
  [
   "Which option would you use to derive a type from an expression using its value category rules?",
   "",
   "decltype|template|virtual|nullptr",
   "Use decltype to derive a type from an expression using its value category rules."
  ],
  [
   "Which option would you use to grant an external function access to private members?",
   "",
   "friend|final|virtual|decltype",
   "Use friend to grant an external function access to private members."
  ],
  [
   "Which term matches this description?",
   "Store unique key-value pairs using hashing.",
   "std::unordered_map|std::stack|std::map|std::list",
   "std::unordered_map — store unique key-value pairs using hashing."
  ],
  [
   "Which term matches this description?",
   "Store unique sorted keys without separate mapped values.",
   "std::set|std::map|std::array|std::forward_list",
   "std::set — store unique sorted keys without separate mapped values."
  ],
  [
   "Which term matches this description?",
   "Store sorted keys allowing repeated keys without mapped values.",
   "std::multiset|std::queue|std::weak_ptr|std::set",
   "std::multiset — store sorted keys allowing repeated keys without mapped values."
  ],
  [
   "Which term matches this description?",
   "Provide a doubly linked sequence.",
   "std::list|std::priority_queue|std::array|std::queue",
   "std::list — provide a doubly linked sequence."
  ],
  [
   "Which option would you use to prevent a converting constructor from being used implicitly?",
   "",
   "explicit|nullptr|friend|namespace",
   "Use explicit to prevent a converting constructor from being used implicitly."
  ],
  [
   "Which option would you use to parameterize a generic function by type?",
   "",
   "template|constexpr|explicit|nullptr",
   "Use template to parameterize a generic function by type."
  ],
  [
   "Which term matches this description?",
   "Provide a singly linked sequence.",
   "std::forward_list|std::multiset|std::weak_ptr|std::priority_queue",
   "std::forward_list — provide a singly linked sequence."
  ],
  [
   "Which term matches this description?",
   "Observe shared ownership without extending lifetime.",
   "std::weak_ptr|std::forward_list|std::multiset|std::map",
   "std::weak_ptr — observe shared ownership without extending lifetime."
  ],
  [
   "You need to cast an expression to an xvalue. Which option fits?",
   "",
   "std::move|std::visit|std::unique_lock|std::variant",
   "std::move — cast an expression to an xvalue."
  ],
  [
   "What is the purpose of std::forward in this context?",
   "",
   "preserve the original value category in a forwarding template|obtain a pointer to a replacement object under lifetime rules|perform shared counter updates without a data race using fetch_add|acquire multiple mutexes with deadlock avoidance",
   "std::forward — preserve the original value category in a forwarding template."
  ],
  [
   "You need to share ownership by reference counting. Which option fits?",
   "",
   "std::shared_ptr|std::optional|std::visit|std::atomic",
   "std::shared_ptr — share ownership by reference counting."
  ],
  [
   "Which option lets you perform shared counter updates without a data race using fetch_add?",
   "",
   "std::atomic|std::optional|std::shared_ptr|std::string_view",
   "std::atomic — perform shared counter updates without a data race using fetch_add."
  ],
  [
   "What is the purpose of std::scoped_lock in this context?",
   "",
   "acquire multiple mutexes with deadlock avoidance|dispatch on the active variant alternative|share ownership by reference counting|perform shared counter updates without a data race using fetch_add",
   "std::scoped_lock — acquire multiple mutexes with deadlock avoidance."
  ],
  [
   "Which option lets you defer locking and unlock manually?",
   "",
   "std::unique_lock|std::enable_if|std::scoped_lock|std::optional",
   "std::unique_lock — defer locking and unlock manually."
  ],
  [
   "You need to wait for a notification using a unique lock. Which option fits?",
   "",
   "std::condition_variable|std::string_view|requires|std::enable_if",
   "std::condition_variable — wait for a notification using a unique lock."
  ],
  [
   "What is the purpose of std::span in this context?",
   "",
   "view contiguous data without ownership|express C++20 template constraints|wait for a notification using a unique lock|acquire multiple mutexes with deadlock avoidance",
   "std::span — view contiguous data without ownership."
  ],
  [
   "You need to inspect text without owning its storage. Which option fits?",
   "",
   "std::string_view|std::variant|std::optional|std::condition_variable",
   "std::string_view — inspect text without owning its storage."
  ],
  [
   "Which option lets you store one of several alternatives inline?",
   "",
   "std::variant|std::condition_variable|std::atomic|requires",
   "std::variant — store one of several alternatives inline."
  ],
  [
   "What is the purpose of std::optional in this context?",
   "",
   "represent a value that may be absent|acquire multiple mutexes with deadlock avoidance|cast an expression to an xvalue|view contiguous data without ownership",
   "std::optional — represent a value that may be absent."
  ],
  [
   "Which option lets you dispatch on the active variant alternative?",
   "",
   "std::visit|std::string_view|requires|std::launder",
   "std::visit — dispatch on the active variant alternative."
  ],
  [
   "You need to obtain a pointer to a replacement object under lifetime rules. Which option fits?",
   "",
   "std::launder|std::span|std::optional|std::move",
   "std::launder — obtain a pointer to a replacement object under lifetime rules."
  ],
  [
   "What is the purpose of std::enable_if in this context?",
   "",
   "conditionally remove overloads by substitution failure|view contiguous data without ownership|perform shared counter updates without a data race using fetch_add|defer locking and unlock manually",
   "std::enable_if — conditionally remove overloads by substitution failure."
  ],
  [
   "You need to express C++20 template constraints. Which option fits?",
   "",
   "requires|std::optional|std::visit|std::string_view",
   "requires — express C++20 template constraints."
  ]
 ],
 [
  [
   "Which collection prevents duplicate integers?",
   "",
   "HashSet<int>|List<int>|Queue<int>",
   "A HashSet keeps one copy of each distinct value."
  ],
  [
   "Complete the keyword to wait asynchronously for a task.",
   "var value = ___ LoadAsync();",
   "await",
   "await suspends the method when the task is incomplete."
  ],
  [
   "What does this return when name is null?",
   "name ?? \"Guest\"",
   "Guest|null|An exception",
   "The null-coalescing operator supplies a fallback for null."
  ],
  [
   "Which option would you use to remove duplicates using equality?",
   "",
   "Distinct|SelectMany|GroupBy|Skip",
   "Use Distinct to remove duplicates using equality."
  ],
  [
   "Which option would you use to select all matching items with a predicate?",
   "",
   "Where|OrderBy|Select|ThenBy",
   "Use Where to select all matching items with a predicate."
  ],
  [
   "Which term matches this description?",
   "Growable indexed sequence backed by an array.",
   "List<T>|Queue<T>|LinkedList<T>|Stack<T>",
   "List<T> — growable indexed sequence backed by an array."
  ],
  [
   "Which term matches this description?",
   "Lookup of values by unique hashed keys.",
   "Dictionary<K,V>|List<T>|Task<T>|Func<T>",
   "Dictionary<K,V> — lookup of values by unique hashed keys."
  ],
  [
   "Which term matches this description?",
   "Remove the most recently added item first.",
   "Stack<T>|IDisposable|IEnumerable<T>|Func<T>",
   "Stack<T> — remove the most recently added item first."
  ],
  [
   "Which option would you use to begin ascending ordering using a key?",
   "",
   "OrderBy|Take|Skip|GroupBy",
   "Use OrderBy to begin ascending ordering using a key."
  ],
  [
   "Which option would you use to keep an initial number of items?",
   "",
   "Take|OrderBy|SelectMany|Distinct",
   "Use Take to keep an initial number of items."
  ],
  [
   "Which option would you use to infer a local variable type?",
   "",
   "var|yield return|IQueryable<T>|SemaphoreSlim",
   "var — infer a local variable type."
  ],
  [
   "Which option would you use to dispose resources at scope exit?",
   "",
   "using|Memory<T>|ConfigureAwait(false)|SemaphoreSlim",
   "using — dispose resources at scope exit."
  ],
  [
   "Which option would you use to get a member name at compile time?",
   "",
   "nameof|Task.WhenAny|ValueTask<T>|var",
   "nameof — get a member name at compile time."
  ],
  [
   "Which option would you use to pass an initialized variable by reference?",
   "",
   "ref|SemaphoreSlim|ValueTask<T>|Interlocked.Increment",
   "ref — pass an initialized variable by reference."
  ],
  [
   "Which option would you use to require assignment through an output parameter?",
   "",
   "out|ref|yield return|var",
   "out — require assignment through an output parameter."
  ],
  [
   "Which option would you use to project each source item to a result?",
   "",
   "Select|Distinct|Take|GroupBy",
   "Use Select to project each source item to a result."
  ],
  [
   "Which term matches this description?",
   "Keep distinct values in sorted order.",
   "SortedSet<T>|List<T>|Queue<T>|Action<T>",
   "SortedSet<T> — keep distinct values in sorted order."
  ],
  [
   "Which term matches this description?",
   "Support iteration using GetEnumerator.",
   "IEnumerable<T>|Queue<T>|Dictionary<K,V>|List<T>",
   "IEnumerable<T> — support iteration using GetEnumerator."
  ],
  [
   "Which term matches this description?",
   "Represent an asynchronous operation with a result.",
   "Task<T>|List<T>|Queue<T>|IEnumerable<T>",
   "Task<T> — represent an asynchronous operation with a result."
  ],
  [
   "Which option would you use to omit an initial number of items?",
   "",
   "Skip|GroupBy|Single|Take",
   "Use Skip to omit an initial number of items."
  ],
  [
   "Which term matches this description?",
   "Represent a parameterless delegate returning T.",
   "Func<T>|SortedSet<T>|LinkedList<T>|IEnumerable<T>",
   "Func<T> — represent a parameterless delegate returning T."
  ],
  [
   "Which term matches this description?",
   "Support deterministic cleanup through Dispose.",
   "IDisposable|Func<T>|SortedSet<T>|Task<T>",
   "IDisposable — support deterministic cleanup through Dispose."
  ],
  [
   "Which option would you use to partition values into keyed groups?",
   "",
   "GroupBy|Single|Where|Distinct",
   "Use GroupBy to partition values into keyed groups."
  ],
  [
   "Which term matches this description?",
   "Navigate nodes using Previous and Next.",
   "LinkedList<T>|Action<T>|IEnumerable<T>|Task<T>",
   "LinkedList<T> — navigate nodes using Previous and Next."
  ],
  [
   "Which option would you use to flatten nested projections into one sequence?",
   "",
   "SelectMany|ThenBy|Single|Where",
   "Use SelectMany to flatten nested projections into one sequence."
  ],
  [
   "Which term matches this description?",
   "Represent a delegate taking one T and returning void.",
   "Action<T>|Task<T>|Func<T>|IDisposable",
   "Action<T> — represent a delegate taking one T and returning void."
  ],
  [
   "Which option would you use to require exactly one matching element and throw otherwise?",
   "",
   "Single|Take|ThenBy|OrderBy",
   "Use Single to require exactly one matching element and throw otherwise."
  ],
  [
   "Which term matches this description?",
   "Process items in arrival order.",
   "Queue<T>|Task<T>|LinkedList<T>|Stack<T>",
   "Queue<T> — process items in arrival order."
  ],
  [
   "Which option would you use to add an ascending tie breaker to an ordered sequence?",
   "",
   "ThenBy|Where|GroupBy|Select",
   "Use ThenBy to add an ascending tie breaker to an ordered sequence."
  ],
  [
   "Which option would you use to check for at least one match?",
   "",
   "Any|SelectMany|Skip|Select",
   "Use Any to check for at least one match."
  ],
  [
   "You need to view contiguous memory without allocating a copy. Which option fits?",
   "",
   "Span<T>|yield return|AsyncLocal<T>|CancellationToken",
   "Span<T> — view contiguous memory without allocating a copy."
  ],
  [
   "What is the purpose of Memory<T> in this context?",
   "",
   "carry a memory view across await boundaries|wait asynchronously for every task|provide expression trees for remote LINQ translation|store data in a logical async flow",
   "Memory<T> — carry a memory view across await boundaries."
  ],
  [
   "You need to stream asynchronous items. Which option fits?",
   "",
   "IAsyncEnumerable<T>|ConfigureAwait(false)|Task.WhenAny|yield return",
   "IAsyncEnumerable<T> — stream asynchronous items."
  ],
  [
   "Which option lets you represent potentially synchronous completion without a Task allocation?",
   "",
   "ValueTask<T>|record class|Interlocked.Increment|CancellationToken",
   "ValueTask<T> — represent potentially synchronous completion without a Task allocation."
  ],
  [
   "What is the purpose of CancellationToken in this context?",
   "",
   "signal cooperative cancellation|restrict property assignment to initialization|wait asynchronously for every task|bound concurrent asynchronous operations",
   "CancellationToken — signal cooperative cancellation."
  ],
  [
   "Which option lets you wait asynchronously for every task?",
   "",
   "Task.WhenAll|SemaphoreSlim|IQueryable<T>|Interlocked.Increment",
   "Task.WhenAll — wait asynchronously for every task."
  ],
  [
   "You need to identify the first completed task. Which option fits?",
   "",
   "Task.WhenAny|CancellationToken|ValueTask<T>|IAsyncEnumerable<T>",
   "Task.WhenAny — identify the first completed task."
  ],
  [
   "What is the purpose of ConfigureAwait(false) in this context?",
   "",
   "avoid requiring a captured context for continuation|emit one iterator value lazily|provide expression trees for remote LINQ translation|wait asynchronously for every task",
   "ConfigureAwait(false) — avoid requiring a captured context for continuation."
  ],
  [
   "You need to increase a shared integer atomically. Which option fits?",
   "",
   "Interlocked.Increment|record class|ValueTask<T>|Memory<T>",
   "Interlocked.Increment — increase a shared integer atomically."
  ],
  [
   "Which option lets you bound concurrent asynchronous operations?",
   "",
   "SemaphoreSlim|CancellationToken|Task.WhenAll|record class",
   "SemaphoreSlim — bound concurrent asynchronous operations."
  ],
  [
   "What is the purpose of AsyncLocal<T> in this context?",
   "",
   "store data in a logical async flow|view contiguous memory without allocating a copy|provide expression trees for remote LINQ translation|increase a shared integer atomically",
   "AsyncLocal<T> — store data in a logical async flow."
  ],
  [
   "Which option lets you provide expression trees for remote LINQ translation?",
   "",
   "IQueryable<T>|IAsyncEnumerable<T>|ConfigureAwait(false)|CancellationToken",
   "IQueryable<T> — provide expression trees for remote LINQ translation."
  ],
  [
   "You need to emit one iterator value lazily. Which option fits?",
   "",
   "yield return|IAsyncEnumerable<T>|Memory<T>|SemaphoreSlim",
   "yield return — emit one iterator value lazily."
  ],
  [
   "What is the purpose of record class in this context?",
   "",
   "generate value equality for a reference type|provide expression trees for remote LINQ translation|avoid requiring a captured context for continuation|emit one iterator value lazily",
   "record class — generate value equality for a reference type."
  ],
  [
   "You need to restrict property assignment to initialization. Which option fits?",
   "",
   "init|IQueryable<T>|Memory<T>|CancellationToken",
   "init — restrict property assignment to initialization."
  ]
 ],
 [
  [
   "Which keyword starts a goroutine?",
   "",
   "go|run|async",
   "The go statement schedules a function call in a new goroutine."
  ],
  [
   "Complete the short declaration inside a function.",
   "score ___ 10",
   ":=",
   "A short declaration creates at least one new local variable."
  ],
  [
   "Which option would you use to begin a function declaration?",
   "",
   "func|chan|select|struct",
   "Use func to begin a function declaration."
  ],
  [
   "Which option would you use to initialize a channel with buffer capacity?",
   "",
   "make|close|clear|cap",
   "Use make to initialize a channel with buffer capacity."
  ],
  [
   "Which option would you use to count current elements in a slice?",
   "",
   "len|delete|recover|panic",
   "Use len to count current elements in a slice."
  ],
  [
   "Which option would you use to declare the package of a source file?",
   "",
   "package|const|chan|fallthrough",
   "Use package to declare the package of a source file."
  ],
  [
   "Which option would you use to define a composite type with named fields?",
   "",
   "struct|const|select|range",
   "Use struct to define a composite type with named fields."
  ],
  [
   "Which option would you use to bring in another package?",
   "",
   "import|defer|range|package",
   "Use import to bring in another package."
  ],
  [
   "Which option would you use to declare a compile-time constant?",
   "",
   "const|struct|import|select",
   "Use const to declare a compile-time constant."
  ],
  [
   "Which option would you use to add elements to a slice and return the resulting slice?",
   "",
   "append|cap|make|panic",
   "Use append to add elements to a slice and return the resulting slice."
  ],
  [
   "Which option would you use to declare a variable with a zero value?",
   "",
   "var|atomic.AddInt64|sync.Pool|map",
   "var — declare a variable with a zero value."
  ],
  [
   "Which option would you use to associate comparable keys with values?",
   "",
   "map|context.WithValue|sync.Pool|string",
   "map — associate comparable keys with values."
  ],
  [
   "Which option would you use to write a loop in Go?",
   "",
   "for|sync.Once|map|errors.As",
   "for — write a loop in Go."
  ],
  [
   "Which option would you use to hold an immutable sequence of bytes?",
   "",
   "string|errors.Is|sync.Once|atomic.AddInt64",
   "string — hold an immutable sequence of bytes."
  ],
  [
   "Which option would you use to store a true or false value?",
   "",
   "bool|errors.As|atomic.AddInt64|for",
   "bool — store a true or false value."
  ],
  [
   "What happens when sending on a closed channel?",
   "",
   "Panic|Silent discard|Returns false",
   "Sending on a closed channel causes a runtime panic."
  ],
  [
   "Which option would you use to choose among channel operations?",
   "",
   "select|struct|interface|func",
   "Use select to choose among channel operations."
  ],
  [
   "Which option would you use to transfer elements between slices?",
   "",
   "copy|clear|panic|recover",
   "Use copy to transfer elements between slices."
  ],
  [
   "Which option would you use to remove every key from a map in Go 1.21 or later?",
   "",
   "clear|cap|new|append",
   "Use clear to remove every key from a map in Go 1.21 or later."
  ],
  [
   "Which option would you use to postpone execution of a call until the surrounding function returns?",
   "",
   "defer|const|range|fallthrough",
   "Use defer to postpone execution of a call until the surrounding function returns."
  ],
  [
   "Which option would you use to iterate over map entries in a for loop?",
   "",
   "range|interface|chan|defer",
   "Use range to iterate over map entries in a for loop."
  ],
  [
   "Which option would you use to remove a single key from a map?",
   "",
   "delete|new|make|recover",
   "Use delete to remove a single key from a map."
  ],
  [
   "Which option would you use to signal no more values will be sent on a channel?",
   "",
   "close|cap|panic|len",
   "Use close to signal no more values will be sent on a channel."
  ],
  [
   "Which option would you use to specify a set of required methods?",
   "",
   "interface|fallthrough|func|range",
   "Use interface to specify a set of required methods."
  ],
  [
   "Which option would you use to start unwinding the goroutine stack with a failure?",
   "",
   "panic|cap|append|clear",
   "Use panic to start unwinding the goroutine stack with a failure."
  ],
  [
   "Which option would you use to declare a channel type?",
   "",
   "chan|defer|func|import",
   "Use chan to declare a channel type."
  ],
  [
   "Which option would you use to allocate a zero value and return its pointer?",
   "",
   "new|close|recover|append",
   "Use new to allocate a zero value and return its pointer."
  ],
  [
   "Which option would you use to intercept a panic directly inside a deferred function?",
   "",
   "recover|close|clear|new",
   "Use recover to intercept a panic directly inside a deferred function."
  ],
  [
   "Which option would you use to measure the backing capacity available to a slice?",
   "",
   "cap|new|delete|copy",
   "Use cap to measure the backing capacity available to a slice."
  ],
  [
   "Which option would you use to execute the next expression switch case unconditionally?",
   "",
   "fallthrough|func|defer|range",
   "Use fallthrough to execute the next expression switch case unconditionally."
  ],
  [
   "You need to run initialization exactly once. Which option fits?",
   "",
   "sync.Once|buffered channel|io.TeeReader|sync.Pool",
   "sync.Once — run initialization exactly once."
  ],
  [
   "What is the purpose of sync.WaitGroup in this context?",
   "",
   "wait for a group of goroutines|copy bytes to a writer as they are read|disable a select case dynamically|allow sends without a receiver until capacity is reached",
   "sync.WaitGroup — wait for a group of goroutines."
  ],
  [
   "You need to allow shared readers and exclusive writers. Which option fits?",
   "",
   "sync.RWMutex|atomic.AddInt64|errors.Is|sync.WaitGroup",
   "sync.RWMutex — allow shared readers and exclusive writers."
  ],
  [
   "Which option lets you reuse temporary objects with optional eviction?",
   "",
   "sync.Pool|sync.RWMutex|nil channel|errors.As",
   "sync.Pool — reuse temporary objects with optional eviction."
  ],
  [
   "What is the purpose of sync.Map in this context?",
   "",
   "provide specialized concurrent key storage|attach request scoped metadata|add to a shared integer atomically|cap bytes read from an input",
   "sync.Map — provide specialized concurrent key storage."
  ],
  [
   "Which option lets you derive cancellation after a duration?",
   "",
   "context.WithTimeout|context.WithValue|errors.As|errors.Is",
   "context.WithTimeout — derive cancellation after a duration."
  ],
  [
   "You need to attach request scoped metadata. Which option fits?",
   "",
   "context.WithValue|io.TeeReader|sync.RWMutex|context.WithTimeout",
   "context.WithValue — attach request scoped metadata."
  ],
  [
   "What is the purpose of errors.Is in this context?",
   "",
   "match a target through wrapped errors|allow shared readers and exclusive writers|cap bytes read from an input|provide specialized concurrent key storage",
   "errors.Is — match a target through wrapped errors."
  ],
  [
   "You need to extract a matching error type through wrapping. Which option fits?",
   "",
   "errors.As|nil channel|sync.Once|sync.RWMutex",
   "errors.As — extract a matching error type through wrapping."
  ],
  [
   "Which option lets you cap bytes read from an input?",
   "",
   "io.LimitReader|errors.As|io.TeeReader|go test -race",
   "io.LimitReader — cap bytes read from an input."
  ],
  [
   "What is the purpose of io.TeeReader in this context?",
   "",
   "copy bytes to a writer as they are read|run initialization exactly once|match a target through wrapped errors|extract a matching error type through wrapping",
   "io.TeeReader — copy bytes to a writer as they are read."
  ],
  [
   "Which option lets you disable a select case dynamically?",
   "",
   "nil channel|errors.As|io.TeeReader|io.LimitReader",
   "nil channel — disable a select case dynamically."
  ],
  [
   "You need to allow sends without a receiver until capacity is reached. Which option fits?",
   "",
   "buffered channel|go test -race|sync.RWMutex|errors.As",
   "buffered channel — allow sends without a receiver until capacity is reached."
  ],
  [
   "What is the purpose of atomic.AddInt64 in this context?",
   "",
   "add to a shared integer atomically|extract a matching error type through wrapping|allow sends without a receiver until capacity is reached|detect concurrent conflicting accesses at runtime",
   "atomic.AddInt64 — add to a shared integer atomically."
  ],
  [
   "You need to detect concurrent conflicting accesses at runtime. Which option fits?",
   "",
   "go test -race|sync.Map|sync.Pool|errors.As",
   "go test -race — detect concurrent conflicting accesses at runtime."
  ]
 ],
 [
  [
   "What happens to a after this assignment?",
   "let a = String::from(\"Hi\"); let b = a;",
   "Ownership moves to b|Both own it|A deep copy is made",
   "String moves by default. Call clone for an independent copy."
  ],
  [
   "Allow the binding to change.",
   "let ___ x = 1; x += 1;",
   "mut",
   "Rust bindings are immutable unless declared mutable."
  ],
  [
   "Which type represents success or failure with an error value?",
   "",
   "Result|Option|Vec",
   "Result contains Ok for success or Err for failure."
  ],
  [
   "Which term matches this description?",
   "Key-value lookup with ordered traversal.",
   "BTreeMap<K,V>|HashSet<T>|HashMap<K,V>|Mutex<T>",
   "BTreeMap<K,V> — key-value lookup with ordered traversal."
  ],
  [
   "Which option would you use to expose an item beyond its module subject to parent visibility?",
   "",
   "pub|loop|impl|match",
   "Use pub to expose an item beyond its module subject to parent visibility."
  ],
  [
   "Which option would you use to perform exhaustive pattern matching?",
   "",
   "match|struct|mod|impl",
   "Use match to perform exhaustive pattern matching."
  ],
  [
   "Which term matches this description?",
   "Unique values using hashing.",
   "HashSet<T>|HashMap<K,V>|BTreeMap<K,V>|VecDeque<T>",
   "HashSet<T> — unique values using hashing."
  ],
  [
   "Which term matches this description?",
   "Growable contiguous sequence.",
   "Vec<T>|HashSet<T>|Mutex<T>|Option<T>",
   "Vec<T> — growable contiguous sequence."
  ],
  [
   "Which term matches this description?",
   "Own a single heap allocation through a simple owning pointer.",
   "Box<T>|HashMap<K,V>|Vec<T>|RefCell<T>",
   "Box<T> — own a single heap allocation through a simple owning pointer."
  ],
  [
   "Which term matches this description?",
   "Represent presence or absence without error details.",
   "Option<T>|Rc<T>|Arc<T>|Vec<T>",
   "Option<T> — represent presence or absence without error details."
  ],
  [
   "Which option would you use to own growable UTF-8 text?",
   "",
   "String|Drop|Cow|str",
   "String — own growable UTF-8 text."
  ],
  [
   "Which option would you use to represent the unsized UTF-8 string slice type?",
   "",
   "str|From|let|PhantomData",
   "str — represent the unsized UTF-8 string slice type."
  ],
  [
   "Which option would you use to bind a local value?",
   "",
   "let|Deref|String|Vec::push",
   "let — bind a local value."
  ],
  [
   "Which option would you use to declare a compile time constant?",
   "",
   "const|Pin|Cow|Drop",
   "const — declare a compile time constant."
  ],
  [
   "Which option would you use to append an element to a vector?",
   "",
   "Vec::push|Drop|Deref|RwLock",
   "Vec::push — append an element to a vector."
  ],
  [
   "Which option would you use to define methods for a type?",
   "",
   "impl|move|trait|loop",
   "Use impl to define methods for a type."
  ],
  [
   "Which option would you use to express an unconditional loop?",
   "",
   "loop|use|fn|enum",
   "Use loop to express an unconditional loop."
  ],
  [
   "Which term matches this description?",
   "Shared ownership with atomic reference counts.",
   "Arc<T>|BTreeMap<K,V>|Mutex<T>|HashMap<K,V>",
   "Arc<T> — shared ownership with atomic reference counts."
  ],
  [
   "Which option would you use to declare a module?",
   "",
   "mod|struct|fn|pub",
   "Use mod to declare a module."
  ],
  [
   "Which option would you use to describe a shared behavior contract?",
   "",
   "trait|impl|move|mod",
   "Use trait to describe a shared behavior contract."
  ],
  [
   "Which option would you use to declare a function?",
   "",
   "fn|move|trait|impl",
   "Use fn to declare a function."
  ],
  [
   "Which term matches this description?",
   "Hash-based key-value lookup.",
   "HashMap<K,V>|HashSet<T>|Rc<T>|Option<T>",
   "HashMap<K,V> — hash-based key-value lookup."
  ],
  [
   "Which term matches this description?",
   "Growable ring buffer supporting both ends.",
   "VecDeque<T>|Rc<T>|Arc<T>|Vec<T>",
   "VecDeque<T> — growable ring buffer supporting both ends."
  ],
  [
   "Which option would you use to define a type with alternative variants?",
   "",
   "enum|mod|trait|fn",
   "Use enum to define a type with alternative variants."
  ],
  [
   "Which term matches this description?",
   "Exclusive access through a lock guard.",
   "Mutex<T>|Arc<T>|HashMap<K,V>|Option<T>",
   "Mutex<T> — exclusive access through a lock guard."
  ],
  [
   "Which option would you use to bring a path into scope?",
   "",
   "use|impl|trait|fn",
   "Use use to bring a path into scope."
  ],
  [
   "Which term matches this description?",
   "Check borrowing at runtime for single-threaded interior mutability.",
   "RefCell<T>|Mutex<T>|Arc<T>|Rc<T>",
   "RefCell<T> — check borrowing at runtime for single-threaded interior mutability."
  ],
  [
   "Which option would you use to define a product type with named fields?",
   "",
   "struct|match|enum|loop",
   "Use struct to define a product type with named fields."
  ],
  [
   "Which option would you use to force a closure to capture by value?",
   "",
   "move|fn|enum|loop",
   "Use move to force a closure to capture by value."
  ],
  [
   "Which term matches this description?",
   "Shared ownership with single-threaded reference counting.",
   "Rc<T>|RefCell<T>|Mutex<T>|HashMap<K,V>",
   "Rc<T> — shared ownership with single-threaded reference counting."
  ],
  [
   "You need to allow ownership transfer across thread boundaries. Which option fits?",
   "",
   "Send|PhantomData|From|Deref",
   "Send — allow ownership transfer across thread boundaries."
  ],
  [
   "What is the purpose of Sync in this context?",
   "",
   "allow shared references across thread boundaries|allow multiple readers or one writer|allow ownership transfer across thread boundaries|initialize a shared cell once",
   "Sync — allow shared references across thread boundaries."
  ],
  [
   "You need to clone borrowed data only on mutation. Which option fits?",
   "",
   "Cow|Iterator::filter_map|Send|From",
   "Cow — clone borrowed data only on mutation."
  ],
  [
   "Which option lets you break reference counted ownership cycles?",
   "",
   "Weak|RwLock|Drop|Send",
   "Weak — break reference counted ownership cycles."
  ],
  [
   "What is the purpose of RwLock in this context?",
   "",
   "allow multiple readers or one writer|define an infallible conversion|define a fallible conversion|allow shared references across thread boundaries",
   "RwLock — allow multiple readers or one writer."
  ],
  [
   "Which option lets you prevent moving a pinned target lacking Unpin?",
   "",
   "Pin|dyn Trait|OnceLock|Weak",
   "Pin — prevent moving a pinned target lacking Unpin."
  ],
  [
   "You need to define automatic cleanup. Which option fits?",
   "",
   "Drop|From|Iterator::filter_map|PhantomData",
   "Drop — define automatic cleanup."
  ],
  [
   "What is the purpose of Deref in this context?",
   "",
   "customize dereference behavior|initialize a shared cell once|allow ownership transfer across thread boundaries|clone borrowed data only on mutation",
   "Deref — customize dereference behavior."
  ],
  [
   "You need to transform items while skipping None. Which option fits?",
   "",
   "Iterator::filter_map|Iterator::flat_map|Weak|Cow",
   "Iterator::filter_map — transform items while skipping None."
  ],
  [
   "Which option lets you flatten each mapped iterable?",
   "",
   "Iterator::flat_map|TryFrom|Pin|Drop",
   "Iterator::flat_map — flatten each mapped iterable."
  ],
  [
   "What is the purpose of From in this context?",
   "",
   "define an infallible conversion|define a fallible conversion|initialize a shared cell once|allow shared references across thread boundaries",
   "From — define an infallible conversion."
  ],
  [
   "Which option lets you define a fallible conversion?",
   "",
   "TryFrom|PhantomData|Cow|OnceLock",
   "TryFrom — define a fallible conversion."
  ],
  [
   "You need to initialize a shared cell once. Which option fits?",
   "",
   "OnceLock|Weak|From|Pin",
   "OnceLock — initialize a shared cell once."
  ],
  [
   "What is the purpose of dyn Trait in this context?",
   "",
   "choose methods via dynamic dispatch|prevent moving a pinned target lacking Unpin|transform items while skipping None|allow shared references across thread boundaries",
   "dyn Trait — choose methods via dynamic dispatch."
  ],
  [
   "You need to associate a type parameter without storing its value. Which option fits?",
   "",
   "PhantomData|Cow|Iterator::filter_map|From",
   "PhantomData — associate a type parameter without storing its value."
  ]
 ],
 [
  [
   "What is the output?",
   "echo \"12\" . \"3\";",
   "123|15|Error",
   "The dot operator concatenates strings."
  ],
  [
   "Supply the variable prefix.",
   "___name = \"Dev\";",
   "$",
   "PHP variable names begin with a dollar sign."
  ],
  [
   "Which operator checks both value and type?",
   "",
   "===|==|=",
   "Strict comparison avoids implicit type conversion."
  ],
  [
   "Which option would you use to find the number of elements?",
   "",
   "count|array_reverse|array_shift|array_pop",
   "Use count to find the number of elements."
  ],
  [
   "Which option would you use to count bytes in a string?",
   "",
   "strlen|json_decode|str_replace|json_encode",
   "Use strlen to count bytes in a string."
  ],
  [
   "Which option would you use to join array values with glue?",
   "",
   "implode|strtolower|strpos|str_replace",
   "Use implode to join array values with glue."
  ],
  [
   "Which option would you use to remove whitespace at both ends?",
   "",
   "trim|strlen|json_decode|strtolower",
   "Use trim to remove whitespace at both ends."
  ],
  [
   "Which option would you use to extract part of a string by offset?",
   "",
   "substr|implode|trim|strtolower",
   "Use substr to extract part of a string by offset."
  ],
  [
   "Which option would you use to convert ASCII uppercase characters to lowercase?",
   "",
   "strtolower|implode|strpos|explode",
   "Use strtolower to convert ASCII uppercase characters to lowercase."
  ],
  [
   "Which option would you use to serialize a value to JSON?",
   "",
   "json_encode|trim|json_decode|str_replace",
   "Use json_encode to serialize a value to JSON."
  ],
  [
   "Which option would you use to output a string?",
   "",
   "echo|match|declare(strict_types=1)|PDO::rollBack",
   "echo — output a string."
  ],
  [
   "Which option would you use to test whether a variable exists and is non-null?",
   "",
   "isset|PDO::beginTransaction|__get|password_hash",
   "isset — test whether a variable exists and is non-null."
  ],
  [
   "Which option would you use to test whether a value is missing or falsey?",
   "",
   "empty|WeakMap|PDO::prepare|PDO::rollBack",
   "empty — test whether a value is missing or falsey."
  ],
  [
   "Which option would you use to combine arrays while renumbering numeric keys?",
   "",
   "array_merge|WeakMap|isset|finally",
   "array_merge — combine arrays while renumbering numeric keys."
  ],
  [
   "Which option would you use to convert ASCII letters to uppercase?",
   "",
   "strtoupper|match|__invoke|declare(strict_types=1)",
   "strtoupper — convert ASCII letters to uppercase."
  ],
  [
   "Which option would you use to parse a JSON string?",
   "",
   "json_decode|htmlspecialchars|json_encode|substr",
   "Use json_decode to parse a JSON string."
  ],
  [
   "Which option would you use to remove duplicate array values?",
   "",
   "array_unique|array_values|array_pop|array_keys",
   "Use array_unique to remove duplicate array values."
  ],
  [
   "Which option would you use to find the first position of a substring?",
   "",
   "strpos|explode|implode|strtolower",
   "Use strpos to find the first position of a substring."
  ],
  [
   "Which option would you use to extract keys from an array?",
   "",
   "array_keys|array_reduce|array_shift|in_array",
   "Use array_keys to extract keys from an array."
  ],
  [
   "Which option would you use to transform array elements using a callback?",
   "",
   "array_map|array_unique|count|array_keys",
   "Use array_map to transform array elements using a callback."
  ],
  [
   "Which option would you use to retain array elements accepted by a callback?",
   "",
   "array_filter|in_array|array_shift|array_values",
   "Use array_filter to retain array elements accepted by a callback."
  ],
  [
   "Which option would you use to encode special HTML characters for text output?",
   "",
   "htmlspecialchars|str_replace|strlen|json_encode",
   "Use htmlspecialchars to encode special HTML characters for text output."
  ],
  [
   "Which option would you use to return a copy in reverse order?",
   "",
   "array_reverse|in_array|array_reduce|array_pop",
   "Use array_reverse to return a copy in reverse order."
  ],
  [
   "Which option would you use to reindex array values starting at zero?",
   "",
   "array_values|count|array_map|array_shift",
   "Use array_values to reindex array values starting at zero."
  ],
  [
   "Which option would you use to test whether a value occurs in an array?",
   "",
   "in_array|array_values|array_keys|count",
   "Use in_array to test whether a value occurs in an array."
  ],
  [
   "Which option would you use to accumulate array elements into a single value?",
   "",
   "array_reduce|array_map|array_values|array_reverse",
   "Use array_reduce to accumulate array elements into a single value."
  ],
  [
   "Which option would you use to split a string using a literal separator?",
   "",
   "explode|json_encode|strtolower|htmlspecialchars",
   "Use explode to split a string using a literal separator."
  ],
  [
   "Which option would you use to replace literal occurrences within text?",
   "",
   "str_replace|substr|explode|strlen",
   "Use str_replace to replace literal occurrences within text."
  ],
  [
   "Which option would you use to remove and return the last array item?",
   "",
   "array_pop|array_filter|array_values|array_unique",
   "Use array_pop to remove and return the last array item."
  ],
  [
   "Which option would you use to remove and return the first array item?",
   "",
   "array_shift|in_array|array_pop|array_map",
   "Use array_shift to remove and return the first array item."
  ],
  [
   "You need to prepare SQL with parameter placeholders. Which option fits?",
   "",
   "PDO::prepare|WeakMap|declare(strict_types=1)|password_hash",
   "PDO::prepare — prepare SQL with parameter placeholders."
  ],
  [
   "What is the purpose of PDO::beginTransaction in this context?",
   "",
   "disable autocommit for a transaction|produce generator values lazily|enable strict scalar calls from a file|make an object callable",
   "PDO::beginTransaction — disable autocommit for a transaction."
  ],
  [
   "You need to cancel uncommitted changes. Which option fits?",
   "",
   "PDO::rollBack|__call|password_hash|__invoke",
   "PDO::rollBack — cancel uncommitted changes."
  ],
  [
   "Which option lets you create a salted password digest?",
   "",
   "password_hash|__invoke|WeakMap|JSON_THROW_ON_ERROR",
   "password_hash — create a salted password digest."
  ],
  [
   "What is the purpose of password_verify in this context?",
   "",
   "check a password against its stored digest|raise JsonException for failed JSON conversion|make an object callable|select an expression using strict comparisons",
   "password_verify — check a password against its stored digest."
  ],
  [
   "Which option lets you produce generator values lazily?",
   "",
   "yield|PDO::rollBack|declare(strict_types=1)|__call",
   "yield — produce generator values lazily."
  ],
  [
   "You need to run cleanup after try or catch. Which option fits?",
   "",
   "finally|__invoke|password_hash|password_verify",
   "finally — run cleanup after try or catch."
  ],
  [
   "What is the purpose of trait in this context?",
   "",
   "reuse method implementations across unrelated classes|select an expression using strict comparisons|raise JsonException for failed JSON conversion|check a password against its stored digest",
   "trait — reuse method implementations across unrelated classes."
  ],
  [
   "You need to make an object callable. Which option fits?",
   "",
   "__invoke|password_verify|PDO::rollBack|PDO::beginTransaction",
   "__invoke — make an object callable."
  ],
  [
   "Which option lets you handle inaccessible instance method calls?",
   "",
   "__call|match|finally|PDO::beginTransaction",
   "__call — handle inaccessible instance method calls."
  ],
  [
   "What is the purpose of __get in this context?",
   "",
   "handle inaccessible property reads|reuse method implementations across unrelated classes|prepare SQL with parameter placeholders|run cleanup after try or catch",
   "__get — handle inaccessible property reads."
  ],
  [
   "Which option lets you enable strict scalar calls from a file?",
   "",
   "declare(strict_types=1)|JSON_THROW_ON_ERROR|__call|PDO::prepare",
   "declare(strict_types=1) — enable strict scalar calls from a file."
  ],
  [
   "You need to select an expression using strict comparisons. Which option fits?",
   "",
   "match|declare(strict_types=1)|PDO::beginTransaction|PDO::prepare",
   "match — select an expression using strict comparisons."
  ],
  [
   "What is the purpose of WeakMap in this context?",
   "",
   "associate data without retaining object keys|enable strict scalar calls from a file|create a salted password digest|prepare SQL with parameter placeholders",
   "WeakMap — associate data without retaining object keys."
  ],
  [
   "You need to raise JsonException for failed JSON conversion. Which option fits?",
   "",
   "JSON_THROW_ON_ERROR|PDO::prepare|password_hash|trait",
   "JSON_THROW_ON_ERROR — raise JsonException for failed JSON conversion."
  ]
 ],
 [
  [
   "Which declaration prevents reassignment?",
   "",
   "val|var|lateinit var",
   "A val reference cannot be reassigned, though the referenced object may be mutable."
  ],
  [
   "Make the type nullable.",
   "var user: String___ = null",
   "?",
   "A nullable type explicitly allows null."
  ],
  [
   "What happens if user is null?",
   "user?.length",
   "Returns null|Throws|Returns zero",
   "A safe call skips access on a null receiver."
  ],
  [
   "Which option would you use to branch by matching several cases?",
   "",
   "when|companion object|open|is",
   "Use when to branch by matching several cases."
  ],
  [
   "Which option would you use to transform every element into a new list item?",
   "",
   "map|associateBy|filter|drop",
   "Use map to transform every element into a new list item."
  ],
  [
   "Which option would you use to retain matching elements?",
   "",
   "filter|flatMap|map|distinct",
   "Use filter to retain matching elements."
  ],
  [
   "Which option would you use to test whether a value has a particular type?",
   "",
   "is|sealed class|suspend|companion object",
   "Use is to test whether a value has a particular type."
  ],
  [
   "Which option would you use to build a map of keys to lists of matching items?",
   "",
   "groupBy|filter|flatMap|distinct",
   "Use groupBy to build a map of keys to lists of matching items."
  ],
  [
   "Which option would you use to return the first match or null if none?",
   "",
   "firstOrNull|singleOrNull|fold|map",
   "Use firstOrNull to return the first match or null if none."
  ],
  [
   "Which option would you use to declare a function?",
   "",
   "fun|open|sealed class|override",
   "Use fun to declare a function."
  ],
  [
   "Which option would you use to declare a reassignable variable?",
   "",
   "var|collectLatest|mutableListOf|noinline",
   "var — declare a reassignable variable."
  ],
  [
   "Which option would you use to construct a read-only list?",
   "",
   "listOf|out|var|async",
   "listOf — construct a read-only list."
  ],
  [
   "Which option would you use to create a resizable list?",
   "",
   "mutableListOf|by lazy|var|out",
   "mutableListOf — create a resizable list."
  ],
  [
   "Which option would you use to pass a scope object as an argument and return the lambda result?",
   "",
   "let|in|launch|crossinline",
   "let — pass a scope object as an argument and return the lambda result."
  ],
  [
   "Which option would you use to configure a receiver and return it?",
   "",
   "apply|crossinline|noinline|collectLatest",
   "apply — configure a receiver and return it."
  ],
  [
   "Which option would you use to permit inheritance from an otherwise final class?",
   "",
   "open|is|fun|when",
   "Use open to permit inheritance from an otherwise final class."
  ],
  [
   "Which option would you use to mark a function that can suspend a coroutine?",
   "",
   "suspend|when|open|is",
   "Use suspend to mark a function that can suspend a coroutine."
  ],
  [
   "Which option would you use to defer initialization of a non-null mutable reference property?",
   "",
   "lateinit|fun|object|sealed class",
   "Use lateinit to defer initialization of a non-null mutable reference property."
  ],
  [
   "Which option would you use to keep the first n elements?",
   "",
   "take|fold|firstOrNull|singleOrNull",
   "Use take to keep the first n elements."
  ],
  [
   "Which option would you use to return a value only when exactly one matches?",
   "",
   "singleOrNull|distinct|flatMap|groupBy",
   "Use singleOrNull to return a value only when exactly one matches."
  ],
  [
   "Which option would you use to restrict direct subclassing to a controlled hierarchy?",
   "",
   "sealed class|suspend|fun|data class",
   "Use sealed class to restrict direct subclassing to a controlled hierarchy."
  ],
  [
   "Which option would you use to preserve the first occurrence of each distinct value?",
   "",
   "distinct|drop|firstOrNull|associateBy",
   "Use distinct to preserve the first occurrence of each distinct value."
  ],
  [
   "Which option would you use to provide a new implementation of an inherited member?",
   "",
   "override|fun|companion object|lateinit",
   "Use override to provide a new implementation of an inherited member."
  ],
  [
   "Which option would you use to generate component functions and copy for a record-like class?",
   "",
   "data class|fun|suspend|lateinit",
   "Use data class to generate component functions and copy for a record-like class."
  ],
  [
   "Which option would you use to omit the first n elements?",
   "",
   "drop|take|fold|distinct",
   "Use drop to omit the first n elements."
  ],
  [
   "Which option would you use to accumulate from an explicit initial value?",
   "",
   "fold|distinct|take|flatMap",
   "Use fold to accumulate from an explicit initial value."
  ],
  [
   "Which option would you use to index elements by key keeping the last duplicate?",
   "",
   "associateBy|groupBy|filter|distinct",
   "Use associateBy to index elements by key keeping the last duplicate."
  ],
  [
   "Which option would you use to declare a named singleton?",
   "",
   "object|sealed class|override|companion object",
   "Use object to declare a named singleton."
  ],
  [
   "Which option would you use to concatenate transformed sublists?",
   "",
   "flatMap|groupBy|map|drop",
   "Use flatMap to concatenate transformed sublists."
  ],
  [
   "Which option would you use to define members accessed through the enclosing class name?",
   "",
   "companion object|object|open|override",
   "Use companion object to define members accessed through the enclosing class name."
  ],
  [
   "You need to access an inline type parameter at runtime. Which option fits?",
   "",
   "reified|launch|async|crossinline",
   "reified — access an inline type parameter at runtime."
  ],
  [
   "What is the purpose of crossinline in this context?",
   "",
   "prevent nonlocal returns from an inline lambda|expose a hot observable current value|declare a covariant type parameter|declare a contravariant type parameter",
   "crossinline — prevent nonlocal returns from an inline lambda."
  ],
  [
   "You need to keep a lambda as a regular function value. Which option fits?",
   "",
   "noinline|by lazy|launch|supervisorScope",
   "noinline — keep a lambda as a regular function value."
  ],
  [
   "Which option lets you declare a covariant type parameter?",
   "",
   "out|withContext|StateFlow|crossinline",
   "out — declare a covariant type parameter."
  ],
  [
   "What is the purpose of in in this context?",
   "",
   "declare a contravariant type parameter|start work returning a Job|broadcast a configurable replay of events|prevent nonlocal returns from an inline lambda",
   "in — declare a contravariant type parameter."
  ],
  [
   "Which option lets you compute a property on first access?",
   "",
   "by lazy|reified|in|noinline",
   "by lazy — compute a property on first access."
  ],
  [
   "You need to run suspending work in another coroutine context. Which option fits?",
   "",
   "withContext|out|reified|async",
   "withContext — run suspending work in another coroutine context."
  ],
  [
   "What is the purpose of async in this context?",
   "",
   "return a Deferred result|run suspending work in another coroutine context|prevent nonlocal returns from an inline lambda|declare a contravariant type parameter",
   "async — return a Deferred result."
  ],
  [
   "You need to start work returning a Job. Which option fits?",
   "",
   "launch|StateFlow|out|reified",
   "launch — start work returning a Job."
  ],
  [
   "Which option lets you isolate sibling coroutines from child failure?",
   "",
   "supervisorScope|withTimeout|out|async",
   "supervisorScope — isolate sibling coroutines from child failure."
  ],
  [
   "What is the purpose of StateFlow in this context?",
   "",
   "expose a hot observable current value|compute a property on first access|declare a covariant type parameter|cancel prior collector work for a newer emission",
   "StateFlow — expose a hot observable current value."
  ],
  [
   "Which option lets you broadcast a configurable replay of events?",
   "",
   "SharedFlow|out|withContext|StateFlow",
   "SharedFlow — broadcast a configurable replay of events."
  ],
  [
   "You need to cancel prior collector work for a newer emission. Which option fits?",
   "",
   "collectLatest|by lazy|supervisorScope|withContext",
   "collectLatest — cancel prior collector work for a newer emission."
  ],
  [
   "What is the purpose of flowOn in this context?",
   "",
   "change execution context upstream of a flow operator|start work returning a Job|return a Deferred result|keep a lambda as a regular function value",
   "flowOn — change execution context upstream of a flow operator."
  ],
  [
   "You need to cancel a coroutine block after a duration. Which option fits?",
   "",
   "withTimeout|withContext|StateFlow|collectLatest",
   "withTimeout — cancel a coroutine block after a duration."
  ]
 ],
 [
  [
   "Which keyword declares a constant?",
   "",
   "let|var|const",
   "Use let for values that do not change."
  ],
  [
   "Complete the optional type.",
   "var age: Int___ = nil",
   "?",
   "An optional holds a value or nil."
  ],
  [
   "Which statement safely unwraps an optional?",
   "",
   "if let|force unwrap|import",
   "Optional binding unwraps a value only when it exists."
  ],
  [
   "Which option would you use to declare a value type with stored fields and no class inheritance?",
   "",
   "struct|enum|inout|extension",
   "Use struct to declare a value type with stored fields and no class inheritance."
  ],
  [
   "Which option would you use to declare cases that can carry associated values?",
   "",
   "enum|var|struct|try",
   "Use enum to declare cases that can carry associated values."
  ],
  [
   "Which option would you use to declare a binding that may be reassigned?",
   "",
   "var|enum|defer|throws",
   "Use var to declare a binding that may be reassigned."
  ],
  [
   "Which option would you use to check for a matching element?",
   "",
   "contains|flatMap|enumerated|suffix",
   "Use contains to check for a matching element."
  ],
  [
   "Which option would you use to retain elements satisfying a predicate?",
   "",
   "filter|enumerated|contains|map",
   "Use filter to retain elements satisfying a predicate."
  ],
  [
   "Which option would you use to declare a named function?",
   "",
   "func|var|protocol|throws",
   "Use func to declare a named function."
  ],
  [
   "Which option would you use to transform each input into one output?",
   "",
   "map|dropFirst|compactMap|prefix",
   "Use map to transform each input into one output."
  ],
  [
   "Which option would you use to exit early when a condition fails?",
   "",
   "guard|Dictionary|unowned|MainActor",
   "guard — exit early when a condition fails."
  ],
  [
   "Which option would you use to store an ordered sequence?",
   "",
   "Array|some|Dictionary|Hashable",
   "Array — store an ordered sequence."
  ],
  [
   "Which option would you use to store unique hashable members?",
   "",
   "Set|withCheckedContinuation|guard|indirect",
   "Set — store unique hashable members."
  ],
  [
   "Which option would you use to map keys to values?",
   "",
   "Dictionary|unowned|actor|async let",
   "Dictionary — map keys to values."
  ],
  [
   "Which option would you use to allow a struct method to change self?",
   "",
   "mutating|Sendable|actor|Set",
   "mutating — allow a struct method to change self."
  ],
  [
   "Which option would you use to add functionality to an existing type?",
   "",
   "extension|enum|try|class",
   "Use extension to add functionality to an existing type."
  ],
  [
   "Which option would you use to flatten the sequences returned by a transform?",
   "",
   "flatMap|suffix|prefix|filter",
   "Use flatMap to flatten the sequences returned by a transform."
  ],
  [
   "Which option would you use to transform items and discard nil results?",
   "",
   "compactMap|map|enumerated|suffix",
   "Use compactMap to transform items and discard nil results."
  ],
  [
   "Which option would you use to take elements from the end?",
   "",
   "suffix|sorted|reduce|map",
   "Use suffix to take elements from the end."
  ],
  [
   "Which option would you use to declare that a function can propagate errors?",
   "",
   "throws|enum|try|struct",
   "Use throws to declare that a function can propagate errors."
  ],
  [
   "Which option would you use to combine elements into an accumulated value?",
   "",
   "reduce|map|suffix|enumerated",
   "Use reduce to combine elements into an accumulated value."
  ],
  [
   "Which option would you use to skip an initial number of elements?",
   "",
   "dropFirst|flatMap|map|enumerated",
   "Use dropFirst to skip an initial number of elements."
  ],
  [
   "Which option would you use to pair elements with zero-based offsets?",
   "",
   "enumerated|dropFirst|suffix|reduce",
   "Use enumerated to pair elements with zero-based offsets."
  ],
  [
   "Which option would you use to specify requirements for conforming types?",
   "",
   "protocol|class|throws|try",
   "Use protocol to specify requirements for conforming types."
  ],
  [
   "Which option would you use to allow modifications to be written back to a caller argument?",
   "",
   "inout|class|var|throws",
   "Use inout to allow modifications to be written back to a caller argument."
  ],
  [
   "Which option would you use to take elements from the beginning?",
   "",
   "prefix|contains|map|reduce",
   "Use prefix to take elements from the beginning."
  ],
  [
   "Which option would you use to schedule cleanup when leaving a scope?",
   "",
   "defer|var|protocol|func",
   "Use defer to schedule cleanup when leaving a scope."
  ],
  [
   "Which option would you use to return an array ordered by comparison?",
   "",
   "sorted|contains|reduce|suffix",
   "Use sorted to return an array ordered by comparison."
  ],
  [
   "Which option would you use to mark a call that can throw?",
   "",
   "try|var|struct|enum",
   "Use try to mark a call that can throw."
  ],
  [
   "Which option would you use to declare a reference type that supports inheritance?",
   "",
   "class|extension|struct|inout",
   "Use class to declare a reference type that supports inheritance."
  ],
  [
   "You need to avoid retaining a target and become nil after release. Which option fits?",
   "",
   "weak|any|some|unowned",
   "weak — avoid retaining a target and become nil after release."
  ],
  [
   "What is the purpose of unowned in this context?",
   "",
   "avoid retaining a target expected to outlive access|avoid retaining a target and become nil after release|launch a scoped asynchronous child binding|manage a dynamic set of child tasks",
   "unowned — avoid retaining a target expected to outlive access."
  ],
  [
   "You need to isolate mutable state from concurrent callers. Which option fits?",
   "",
   "actor|MainActor|unowned|indirect",
   "actor — isolate mutable state from concurrent callers."
  ],
  [
   "Which option lets you isolate UI work to the main actor?",
   "",
   "MainActor|Hashable|Sendable|actor",
   "MainActor — isolate UI work to the main actor."
  ],
  [
   "What is the purpose of Sendable in this context?",
   "",
   "mark values safe to transfer across concurrency domains|avoid retaining a target and become nil after release|hide a single concrete return type behind a protocol|bridge a nonthrowing callback to async with misuse checks",
   "Sendable — mark values safe to transfer across concurrency domains."
  ],
  [
   "Which option lets you launch a scoped asynchronous child binding?",
   "",
   "async let|weak|MainActor|Hashable",
   "async let — launch a scoped asynchronous child binding."
  ],
  [
   "You need to manage a dynamic set of child tasks. Which option fits?",
   "",
   "TaskGroup|MainActor|unowned|indirect",
   "TaskGroup — manage a dynamic set of child tasks."
  ],
  [
   "What is the purpose of withCheckedContinuation in this context?",
   "",
   "bridge a nonthrowing callback to async with misuse checks|isolate UI work to the main actor|manage a dynamic set of child tasks|launch a scoped asynchronous child binding",
   "withCheckedContinuation — bridge a nonthrowing callback to async with misuse checks."
  ],
  [
   "You need to declare a protocol placeholder type. Which option fits?",
   "",
   "associatedtype|indirect|actor|TaskGroup",
   "associatedtype — declare a protocol placeholder type."
  ],
  [
   "Which option lets you hide a single concrete return type behind a protocol?",
   "",
   "some|unowned|Sendable|indirect",
   "some — hide a single concrete return type behind a protocol."
  ],
  [
   "What is the purpose of any in this context?",
   "",
   "declare an explicit existential container|mark values safe to transfer across concurrency domains|support hashed collection membership|avoid retaining a target and become nil after release",
   "any — declare an explicit existential container."
  ],
  [
   "Which option lets you combine encoding and decoding contracts?",
   "",
   "Codable|indirect|any|actor",
   "Codable — combine encoding and decoding contracts."
  ],
  [
   "You need to define equality comparisons. Which option fits?",
   "",
   "Equatable|Sendable|associatedtype|some",
   "Equatable — define equality comparisons."
  ],
  [
   "What is the purpose of Hashable in this context?",
   "",
   "support hashed collection membership|allow recursive enum payloads|launch a scoped asynchronous child binding|manage a dynamic set of child tasks",
   "Hashable — support hashed collection membership."
  ],
  [
   "You need to allow recursive enum payloads. Which option fits?",
   "",
   "indirect|associatedtype|some|Codable",
   "indirect — allow recursive enum payloads."
  ]
 ],
 [
  [
   "Which type requires narrowing before arbitrary method calls?",
   "",
   "unknown|any|never[]",
   "Narrow unknown using checks such as typeof."
  ],
  [
   "Name this type relationship in one word.",
   "type Id = string | number;",
   "union",
   "A union allows either member type."
  ],
  [
   "When are TypeScript annotations normally checked?",
   "",
   "During type checking|At every runtime call|Only in the database",
   "Type annotations are erased when emitting JavaScript."
  ],
  [
   "Which option would you use to check that a class fulfills an interface?",
   "",
   "implements|satisfies|infer|as const",
   "Use implements to check that a class fulfills an interface."
  ],
  [
   "Which option would you use to disable normal type checking for a value?",
   "",
   "any|as const|abstract|void",
   "Use any to disable normal type checking for a value."
  ],
  [
   "Which option would you use to declare an object contract supporting declaration merging?",
   "",
   "interface|never|abstract|infer",
   "Use interface to declare an object contract supporting declaration merging."
  ],
  [
   "Which option would you use to prevent direct construction of a base class?",
   "",
   "abstract|typeof|satisfies|infer",
   "Use abstract to prevent direct construction of a base class."
  ],
  [
   "Which option would you use to check compatibility without replacing the inferred type with the target?",
   "",
   "satisfies|infer|any|abstract",
   "Use satisfies to check compatibility without replacing the inferred type with the target."
  ],
  [
   "Which option would you use to derive a union of property keys from a type?",
   "",
   "keyof|any|interface|void",
   "Use keyof to derive a union of property keys from a type."
  ],
  [
   "Which option would you use to indicate that callers should ignore a function result?",
   "",
   "void|infer|typeof|keyof",
   "Use void to indicate that callers should ignore a function result."
  ],
  [
   "Which option would you use to describe textual values?",
   "",
   "string|declaration merging|type|noUncheckedIndexedAccess",
   "string — describe textual values."
  ],
  [
   "Which option would you use to describe true or false?",
   "",
   "boolean|type|type predicate|discriminated union",
   "boolean — describe true or false."
  ],
  [
   "Which option would you use to fix positional element types?",
   "",
   "tuple|ConstructorParameters<T>|noUncheckedIndexedAccess|declaration merging",
   "tuple — fix positional element types."
  ],
  [
   "Which option would you use to declare named constants?",
   "",
   "enum|ConstructorParameters<T>|declaration merging|conditional type",
   "enum — declare named constants."
  ],
  [
   "Which option would you use to declare a type alias?",
   "",
   "type|NoInfer<T>|OmitThisParameter<T>|string",
   "type — declare a type alias."
  ],
  [
   "Which option would you use to remove union members assignable to U?",
   "",
   "Exclude<T,U>|Required<T>|NonNullable<T>|Pick<T,K>",
   "Use Exclude<T,U> to remove union members assignable to U."
  ],
  [
   "Which option would you use to make all properties optional?",
   "",
   "Partial<T>|Pick<T,K>|Extract<T,U>|Record<K,V>",
   "Use Partial<T> to make all properties optional."
  ],
  [
   "Which option would you use to exclude selected property keys?",
   "",
   "Omit<T,K>|NonNullable<T>|Partial<T>|Record<K,V>",
   "Use Omit<T,K> to exclude selected property keys."
  ],
  [
   "Which option would you use to obtain a function return type?",
   "",
   "ReturnType<F>|NonNullable<T>|Readonly<T>|Omit<T,K>",
   "Use ReturnType<F> to obtain a function return type."
  ],
  [
   "Which option would you use to prevent reassignment of top-level properties?",
   "",
   "Readonly<T>|Record<K,V>|Pick<T,K>|Extract<T,U>",
   "Use Readonly<T> to prevent reassignment of top-level properties."
  ],
  [
   "Which option would you use to obtain a tuple of function parameters?",
   "",
   "Parameters<F>|Pick<T,K>|ReturnType<F>|Partial<T>",
   "Use Parameters<F> to obtain a tuple of function parameters."
  ],
  [
   "Which option would you use to refer to the type of an existing value in a type expression?",
   "",
   "typeof|abstract|never|any",
   "Use typeof to refer to the type of an existing value in a type expression."
  ],
  [
   "Which option would you use to remove null and undefined from a union?",
   "",
   "NonNullable<T>|Required<T>|Extract<T,U>|Omit<T,K>",
   "Use NonNullable<T> to remove null and undefined from a union."
  ],
  [
   "Which option would you use to introduce an inferred type variable inside a conditional type?",
   "",
   "infer|satisfies|any|keyof",
   "Use infer to introduce an inferred type variable inside a conditional type."
  ],
  [
   "Which option would you use to represent an impossible value?",
   "",
   "never|any|typeof|interface",
   "Use never to represent an impossible value."
  ],
  [
   "Which option would you use to preserve literal types and infer readonly tuples from array literals?",
   "",
   "as const|typeof|never|implements",
   "Use as const to preserve literal types and infer readonly tuples from array literals."
  ],
  [
   "Which option would you use to construct an object type mapping keys K to values V?",
   "",
   "Record<K,V>|Omit<T,K>|Required<T>|Parameters<F>",
   "Use Record<K,V> to construct an object type mapping keys K to values V."
  ],
  [
   "Which option would you use to keep only selected keys?",
   "",
   "Pick<T,K>|Exclude<T,U>|Extract<T,U>|Omit<T,K>",
   "Use Pick<T,K> to keep only selected keys."
  ],
  [
   "Which option would you use to remove optional modifiers from all properties?",
   "",
   "Required<T>|Omit<T,K>|NonNullable<T>|Record<K,V>",
   "Use Required<T> to remove optional modifiers from all properties."
  ],
  [
   "Which option would you use to retain only union members assignable to U?",
   "",
   "Extract<T,U>|NonNullable<T>|Pick<T,K>|Exclude<T,U>",
   "Use Extract<T,U> to retain only union members assignable to U."
  ],
  [
   "You need to recursively unwrap promise-like types. Which option fits?",
   "",
   "Awaited<T>|exactOptionalPropertyTypes|mapped type|assertion signature",
   "Awaited<T> — recursively unwrap promise-like types."
  ],
  [
   "What is the purpose of InstanceType<T> in this context?",
   "",
   "extract the instance produced by a constructor|remove the explicit this parameter|narrow alternatives using a shared literal property|narrow after a function returns without throwing",
   "InstanceType<T> — extract the instance produced by a constructor."
  ],
  [
   "You need to obtain a constructor argument tuple. Which option fits?",
   "",
   "ConstructorParameters<T>|OmitThisParameter<T>|exactOptionalPropertyTypes|mapped type",
   "ConstructorParameters<T> — obtain a constructor argument tuple."
  ],
  [
   "Which option lets you extract an explicit this parameter?",
   "",
   "ThisParameterType<T>|InstanceType<T>|exactOptionalPropertyTypes|Awaited<T>",
   "ThisParameterType<T> — extract an explicit this parameter."
  ],
  [
   "What is the purpose of OmitThisParameter<T> in this context?",
   "",
   "remove the explicit this parameter|obtain a constructor argument tuple|distinguish absence from explicitly assigned undefined|choose a type using an extends test",
   "OmitThisParameter<T> — remove the explicit this parameter."
  ],
  [
   "Which option lets you block inference from a particular position?",
   "",
   "NoInfer<T>|Awaited<T>|mapped type|template literal type",
   "NoInfer<T> — block inference from a particular position."
  ],
  [
   "You need to narrow alternatives using a shared literal property. Which option fits?",
   "",
   "discriminated union|NoInfer<T>|template literal type|Awaited<T>",
   "discriminated union — narrow alternatives using a shared literal property."
  ],
  [
   "What is the purpose of mapped type in this context?",
   "",
   "transform every key of a type|narrow alternatives using a shared literal property|declare a custom boolean narrowing function|block inference from a particular position",
   "mapped type — transform every key of a type."
  ],
  [
   "You need to choose a type using an extends test. Which option fits?",
   "",
   "conditional type|OmitThisParameter<T>|ConstructorParameters<T>|Awaited<T>",
   "conditional type — choose a type using an extends test."
  ],
  [
   "Which option lets you compose string literal types?",
   "",
   "template literal type|exactOptionalPropertyTypes|noUncheckedIndexedAccess|mapped type",
   "template literal type — compose string literal types."
  ],
  [
   "What is the purpose of type predicate in this context?",
   "",
   "declare a custom boolean narrowing function|extract the instance produced by a constructor|obtain a constructor argument tuple|extract an explicit this parameter",
   "type predicate — declare a custom boolean narrowing function."
  ],
  [
   "Which option lets you narrow after a function returns without throwing?",
   "",
   "assertion signature|ThisParameterType<T>|conditional type|template literal type",
   "assertion signature — narrow after a function returns without throwing."
  ],
  [
   "You need to combine compatible interface declarations. Which option fits?",
   "",
   "declaration merging|conditional type|Awaited<T>|mapped type",
   "declaration merging — combine compatible interface declarations."
  ],
  [
   "What is the purpose of exactOptionalPropertyTypes in this context?",
   "",
   "distinguish absence from explicitly assigned undefined|recursively unwrap promise-like types|narrow alternatives using a shared literal property|transform every key of a type",
   "exactOptionalPropertyTypes — distinguish absence from explicitly assigned undefined."
  ],
  [
   "You need to include undefined for unchecked index signature reads. Which option fits?",
   "",
   "noUncheckedIndexedAccess|ThisParameterType<T>|InstanceType<T>|OmitThisParameter<T>",
   "noUncheckedIndexedAccess — include undefined for unchecked index signature reads."
  ]
 ],
 [
  [
   "Which element identifies the primary content?",
   "",
   "main|aside|footer",
   "A main landmark helps readers navigate to primary content."
  ],
  [
   "Name the attribute linking this label to the input.",
   "<label ___=\"email\">Email</label>\n<input id=\"email\">",
   "for",
   "The for value matches the input id."
  ],
  [
   "Which alt text fits a purely decorative image?",
   "",
   "An empty string|The filename|A full paragraph",
   "An empty alt lets screen readers skip decorative images."
  ],
  [
   "Which option would you use to select the browsing context for a link?",
   "",
   "target|href|readonly|pattern",
   "Use target to select the browsing context for a link."
  ],
  [
   "Which option would you use to prevent empty submission of a mandatory text field?",
   "",
   "required|multiple|pattern|disabled",
   "Use required to prevent empty submission of a mandatory text field."
  ],
  [
   "Which option would you use to show a hint inside an empty text input?",
   "",
   "placeholder|disabled|readonly|loading",
   "Use placeholder to show a hint inside an empty text input."
  ],
  [
   "Which option would you use to group related form controls?",
   "",
   "fieldset|summary|time|figcaption",
   "Use fieldset to group related form controls."
  ],
  [
   "Which option would you use to group major navigation links?",
   "",
   "nav|label|legend|figcaption",
   "Use nav to group major navigation links."
  ],
  [
   "Which option would you use to specify the destination of a hyperlink?",
   "",
   "href|multiple|pattern|src",
   "Use href to specify the destination of a hyperlink."
  ],
  [
   "Which option would you use to give an individual input an accessible text label?",
   "",
   "label|article|time|figcaption",
   "Use label to give an individual input an accessible text label."
  ],
  [
   "Which option would you use to mark a top level heading?",
   "",
   "h1|inert|preload|lang",
   "h1 — mark a top level heading."
  ],
  [
   "Which option would you use to mark an ordered list?",
   "",
   "ol|lang|preload|aria-describedby",
   "ol — mark an ordered list."
  ],
  [
   "Which option would you use to identify a table header cell?",
   "",
   "th|inert|button|template",
   "th — identify a table header cell."
  ],
  [
   "Which option would you use to declare the document language?",
   "",
   "lang|scope|template|picture",
   "lang — declare the document language."
  ],
  [
   "Which option would you use to provide a native clickable form control?",
   "",
   "button|template|defer|picture",
   "button — provide a native clickable form control."
  ],
  [
   "Which option would you use to create a native expandable disclosure?",
   "",
   "details|article|label|summary",
   "Use details to create a native expandable disclosure."
  ],
  [
   "Which option would you use to require a text input to match a regular expression?",
   "",
   "pattern|required|loading|src",
   "Use pattern to require a text input to match a regular expression."
  ],
  [
   "Which option would you use to caption a group of form controls?",
   "",
   "legend|figcaption|figure|aside",
   "Use legend to caption a group of form controls."
  ],
  [
   "Which option would you use to provide the visible heading of a disclosure?",
   "",
   "summary|fieldset|figcaption|aside",
   "Use summary to provide the visible heading of a disclosure."
  ],
  [
   "Which option would you use to make an input unavailable and exclude it from submission?",
   "",
   "disabled|required|multiple|href",
   "Use disabled to make an input unavailable and exclude it from submission."
  ],
  [
   "Which option would you use to prevent text editing while retaining the submitted value?",
   "",
   "readonly|target|placeholder|name",
   "Use readonly to prevent text editing while retaining the submitted value."
  ],
  [
   "Which option would you use to allow several selected options in a select?",
   "",
   "multiple|name|src|readonly",
   "Use multiple to allow several selected options in a select."
  ],
  [
   "Which option would you use to represent a machine-readable date or time?",
   "",
   "time|aside|nav|figure",
   "Use time to represent a machine-readable date or time."
  ],
  [
   "Which option would you use to mark tangentially related content?",
   "",
   "aside|figure|fieldset|summary",
   "Use aside to mark tangentially related content."
  ],
  [
   "Which option would you use to request lazy fetching of an image?",
   "",
   "loading|pattern|target|multiple",
   "Use loading to request lazy fetching of an image."
  ],
  [
   "Which option would you use to define the field key during form submission?",
   "",
   "name|loading|placeholder|href",
   "Use name to define the field key during form submission."
  ],
  [
   "Which option would you use to specify the image resource URL?",
   "",
   "src|disabled|pattern|target",
   "Use src to specify the image resource URL."
  ],
  [
   "Which option would you use to mark independently reusable content?",
   "",
   "article|nav|summary|time",
   "Use article to mark independently reusable content."
  ],
  [
   "Which option would you use to supply a caption for a figure?",
   "",
   "figcaption|nav|figure|time",
   "Use figcaption to supply a caption for a figure."
  ],
  [
   "Which option would you use to wrap self-contained content with an optional caption?",
   "",
   "figure|aside|label|article",
   "Use figure to wrap self-contained content with an optional caption."
  ],
  [
   "You need to declare candidate image sources. Which option fits?",
   "",
   "srcset|slot|referrerpolicy|template",
   "srcset — declare candidate image sources."
  ],
  [
   "What is the purpose of sizes in this context?",
   "",
   "describe expected image slot widths|run a classic external script as soon as ready|fetch a current page resource early|exclude a subtree from focus and interaction",
   "sizes — describe expected image slot widths."
  ],
  [
   "You need to offer art direction using media conditions. Which option fits?",
   "",
   "picture|srcset|noopener|sizes",
   "picture — offer art direction using media conditions."
  ],
  [
   "Which option lets you fetch a current page resource early?",
   "",
   "preload|slot|preconnect|scope",
   "preload — fetch a current page resource early."
  ],
  [
   "What is the purpose of preconnect in this context?",
   "",
   "establish an early connection to an origin|restrict an embedded frame|store inert markup for later cloning|associate extended descriptive text by ID",
   "preconnect — establish an early connection to an origin."
  ],
  [
   "Which option lets you run classic scripts in document order after parsing?",
   "",
   "defer|sizes|async|srcset",
   "defer — run classic scripts in document order after parsing."
  ],
  [
   "You need to run a classic external script as soon as ready. Which option fits?",
   "",
   "async|inert|preload|picture",
   "async — run a classic external script as soon as ready."
  ],
  [
   "What is the purpose of sandbox in this context?",
   "",
   "restrict an embedded frame|prevent a new window accessing its opener|establish an early connection to an origin|store inert markup for later cloning",
   "sandbox — restrict an embedded frame."
  ],
  [
   "You need to control referrer information on a request. Which option fits?",
   "",
   "referrerpolicy|sizes|scope|aria-describedby",
   "referrerpolicy — control referrer information on a request."
  ],
  [
   "Which option lets you prevent a new window accessing its opener?",
   "",
   "noopener|picture|aria-describedby|sandbox",
   "noopener — prevent a new window accessing its opener."
  ],
  [
   "What is the purpose of inert in this context?",
   "",
   "exclude a subtree from focus and interaction|fetch a current page resource early|run classic scripts in document order after parsing|offer art direction using media conditions",
   "inert — exclude a subtree from focus and interaction."
  ],
  [
   "Which option lets you associate extended descriptive text by ID?",
   "",
   "aria-describedby|template|defer|async",
   "aria-describedby — associate extended descriptive text by ID."
  ],
  [
   "You need to link a header cell to its row or column. Which option fits?",
   "",
   "scope|referrerpolicy|picture|sandbox",
   "scope — link a header cell to its row or column."
  ],
  [
   "What is the purpose of template in this context?",
   "",
   "store inert markup for later cloning|run classic scripts in document order after parsing|establish an early connection to an origin|prevent a new window accessing its opener",
   "template — store inert markup for later cloning."
  ],
  [
   "You need to define a content insertion point in shadow DOM. Which option fits?",
   "",
   "slot|noopener|preload|template",
   "slot — define a content insertion point in shadow DOM."
  ]
 ],
 [
  [
   "Which selector has higher specificity?",
   "",
   "#card|.card|div",
   "An ID selector outweighs a single class or element selector."
  ],
  [
   "Activate flex layout.",
   "display: ___;",
   "flex",
   "Flexbox arranges children along a main axis."
  ],
  [
   "Which value includes padding and border in the declared width?",
   "",
   "border-box|content-box|margin-box",
   "With border-box, the declared width covers content, padding and border."
  ],
  [
   "Which option would you use to adjust transparency of an entire element including children?",
   "",
   "opacity|object-fit|z-index|transition",
   "Use opacity to adjust transparency of an entire element including children."
  ],
  [
   "Which option would you use to adjust spacing between characters?",
   "",
   "letter-spacing|z-index|padding|transition",
   "Use letter-spacing to adjust spacing between characters."
  ],
  [
   "Which option would you use to round box corners?",
   "",
   "border-radius|line-height|transition|z-index",
   "Use border-radius to round box corners."
  ],
  [
   "Which option would you use to space content from its own border?",
   "",
   "padding|z-index|letter-spacing|overflow",
   "Use padding to space content from its own border."
  ],
  [
   "Which option would you use to allow flex items to move onto additional lines?",
   "",
   "flex-wrap|justify-content|grid-template-columns|align-self",
   "Use flex-wrap to allow flex items to move onto additional lines."
  ],
  [
   "Which option would you use to set the preferred line box height?",
   "",
   "line-height|transition|overflow|object-fit",
   "Use line-height to set the preferred line box height."
  ],
  [
   "Which option would you use to place space outside a box border?",
   "",
   "margin|letter-spacing|border-radius|opacity",
   "Use margin to place space outside a box border."
  ],
  [
   "Which option would you use to set the background fill color?",
   "",
   "background-color|:has()|position|:where()",
   "background-color — set the background fill color."
  ],
  [
   "Which option would you use to choose grid or flex formatting?",
   "",
   "display|clamp()|background-color|:where()",
   "display — choose grid or flex formatting."
  ],
  [
   "Which option would you use to adjust glyph weight?",
   "",
   "font-weight|:where()|contain|@layer",
   "font-weight — adjust glyph weight."
  ],
  [
   "Which option would you use to align inline content horizontally?",
   "",
   "text-align|subgrid|font-weight|container-type",
   "text-align — align inline content horizontally."
  ],
  [
   "Which option would you use to select a positioning scheme?",
   "",
   "position|@layer|container-type|:has()",
   "position — select a positioning scheme."
  ],
  [
   "Which option would you use to control an item share of positive free space?",
   "",
   "flex-grow|flex-shrink|order|gap",
   "Use flex-grow to control an item share of positive free space."
  ],
  [
   "Which option would you use to define explicit grid column sizes?",
   "",
   "grid-template-columns|flex-direction|order|flex-shrink",
   "Use grid-template-columns to define explicit grid column sizes."
  ],
  [
   "Which option would you use to animate changes between property values over time?",
   "",
   "transition|letter-spacing|padding|z-index",
   "Use transition to animate changes between property values over time."
  ],
  [
   "Which option would you use to control how an image fits its content box?",
   "",
   "object-fit|letter-spacing|overflow|transform",
   "Use object-fit to control how an image fits its content box."
  ],
  [
   "Which option would you use to control an item shrink factor when space is insufficient?",
   "",
   "flex-shrink|flex-direction|grid-template-columns|flex-wrap",
   "Use flex-shrink to control an item shrink factor when space is insufficient."
  ],
  [
   "Which option would you use to specify a grid item column placement?",
   "",
   "grid-column|justify-content|order|flex-wrap",
   "Use grid-column to specify a grid item column placement."
  ],
  [
   "Which option would you use to set default cross-axis alignment for flex items?",
   "",
   "align-items|order|align-self|flex-shrink",
   "Use align-items to set default cross-axis alignment for flex items."
  ],
  [
   "Which option would you use to change visual ordering of flex items?",
   "",
   "order|flex-shrink|justify-content|grid-column",
   "Use order to change visual ordering of flex items."
  ],
  [
   "Which option would you use to control clipping or scrolling of excess content?",
   "",
   "overflow|opacity|transition|z-index",
   "Use overflow to control clipping or scrolling of excess content."
  ],
  [
   "Which option would you use to choose the direction of the main flex axis?",
   "",
   "flex-direction|order|justify-content|gap",
   "Use flex-direction to choose the direction of the main flex axis."
  ],
  [
   "Which option would you use to distribute free space along a flex container main axis?",
   "",
   "justify-content|gap|grid-column|flex-grow",
   "Use justify-content to distribute free space along a flex container main axis."
  ],
  [
   "Which option would you use to space adjacent grid tracks without adding outside margins?",
   "",
   "gap|align-items|flex-shrink|grid-template-columns",
   "Use gap to space adjacent grid tracks without adding outside margins."
  ],
  [
   "Which option would you use to override cross-axis alignment for one flex item?",
   "",
   "align-self|flex-shrink|gap|grid-template-columns",
   "Use align-self to override cross-axis alignment for one flex item."
  ],
  [
   "Which option would you use to set stacking order within a stacking context?",
   "",
   "z-index|line-height|opacity|object-fit",
   "Use z-index to set stacking order within a stacking context."
  ],
  [
   "Which option would you use to rotate an element without changing normal layout?",
   "",
   "transform|letter-spacing|z-index|margin",
   "Use transform to rotate an element without changing normal layout."
  ],
  [
   "You need to force a stacking context with isolate. Which option fits?",
   "",
   "isolation|:where()|prefers-reduced-motion|clamp()",
   "isolation — force a stacking context with isolate."
  ],
  [
   "What is the purpose of contain in this context?",
   "",
   "limit layout and paint effects to a subtree|force a stacking context with isolate|supply a preferred width to height ratio|bound a fluid value between two extremes",
   "contain — limit layout and paint effects to a subtree."
  ],
  [
   "You need to establish an inline size query container. Which option fits?",
   "",
   "container-type|scroll-snap-type|prefers-reduced-motion|:where()",
   "container-type — establish an inline size query container."
  ],
  [
   "Which option lets you control cascade precedence among named groups?",
   "",
   "@layer|prefers-reduced-motion|pointer-events|contain",
   "@layer — control cascade precedence among named groups."
  ],
  [
   "What is the purpose of :where() in this context?",
   "",
   "group selectors with zero specificity|prevent scroll chaining to ancestors|control cascade precedence among named groups|force a stacking context with isolate",
   ":where() — group selectors with zero specificity."
  ],
  [
   "Which option lets you match an element based on relative descendants?",
   "",
   ":has()|subgrid|container-type|prefers-reduced-motion",
   ":has() — match an element based on relative descendants."
  ],
  [
   "You need to set lower and upper grid track bounds. Which option fits?",
   "",
   "minmax()|:has()|overscroll-behavior|@layer",
   "minmax() — set lower and upper grid track bounds."
  ],
  [
   "What is the purpose of clamp() in this context?",
   "",
   "bound a fluid value between two extremes|detect a request for less animation|prevent scroll chaining to ancestors|inherit parent grid tracks on an axis",
   "clamp() — bound a fluid value between two extremes."
  ],
  [
   "You need to inherit parent grid tracks on an axis. Which option fits?",
   "",
   "subgrid|container-type|aspect-ratio|contain",
   "subgrid — inherit parent grid tracks on an axis."
  ],
  [
   "Which option lets you supply a preferred width to height ratio?",
   "",
   "aspect-ratio|scroll-snap-type|:where()|minmax()",
   "aspect-ratio — supply a preferred width to height ratio."
  ],
  [
   "What is the purpose of scroll-snap-type in this context?",
   "",
   "define snapping behavior on a scroll container|inherit parent grid tracks on an axis|bound a fluid value between two extremes|supply a preferred width to height ratio",
   "scroll-snap-type — define snapping behavior on a scroll container."
  ],
  [
   "Which option lets you hint at an upcoming property change?",
   "",
   "will-change|container-type|contain|:where()",
   "will-change — hint at an upcoming property change."
  ],
  [
   "You need to detect a request for less animation. Which option fits?",
   "",
   "prefers-reduced-motion|pointer-events|:has()|overscroll-behavior",
   "prefers-reduced-motion — detect a request for less animation."
  ],
  [
   "What is the purpose of pointer-events in this context?",
   "",
   "exclude an element from pointer targeting|bound a fluid value between two extremes|force a stacking context with isolate|prevent scroll chaining to ancestors",
   "pointer-events — exclude an element from pointer targeting."
  ],
  [
   "You need to prevent scroll chaining to ancestors. Which option fits?",
   "",
   "overscroll-behavior|will-change|scroll-snap-type|@layer",
   "overscroll-behavior — prevent scroll chaining to ancestors."
  ]
 ],
 [
  [
   "What can delay all requests on the same event loop?",
   "",
   "A long synchronous loop|An idle timer|A pending socket read",
   "Long synchronous work delays other callbacks."
  ],
  [
   "Complete the CommonJS import.",
   "const fs = ___(\"node:fs\");",
   "require",
   "CommonJS loads modules using require."
  ],
  [
   "Which option would you use to read incoming terminal data?",
   "",
   "process.stdin|process.version|process.env|process.stdout",
   "Use process.stdin to read incoming terminal data."
  ],
  [
   "Which option would you use to identify the operating system platform?",
   "",
   "process.platform|process.argv|process.stderr|process.cwd()",
   "Use process.platform to identify the operating system platform."
  ],
  [
   "Which option would you use to obtain the current working directory?",
   "",
   "process.cwd()|process.version|process.pid|process.argv",
   "Use process.cwd() to obtain the current working directory."
  ],
  [
   "Which option would you use to inspect command-line arguments?",
   "",
   "process.argv|process.env|process.stderr|process.exitCode",
   "Use process.argv to inspect command-line arguments."
  ],
  [
   "Which option would you use to read environment variables?",
   "",
   "process.env|process.pid|process.version|process.cwd()",
   "Use process.env to read environment variables."
  ],
  [
   "Which option would you use to read the running Node version?",
   "",
   "process.version|process.stdout|process.env|process.uptime()",
   "Use process.version to read the running Node version."
  ],
  [
   "Which option would you use to access the EventEmitter class?",
   "",
   "node:events|node:stream|node:path|node:worker_threads",
   "Use node:events to access the EventEmitter class."
  ],
  [
   "Which option would you use to write normal program output?",
   "",
   "process.stdout|process.exitCode|process.argv|process.pid",
   "Use process.stdout to write normal program output."
  ],
  [
   "Which option would you use to create package metadata?",
   "",
   "npm init|require.resolve|AsyncLocalStorage|child_process.spawn",
   "npm init — create package metadata."
  ],
  [
   "Which option would you use to install dependencies from a locked tree?",
   "",
   "npm ci|AsyncLocalStorage|Buffer|npm run",
   "npm ci — install dependencies from a locked tree."
  ],
  [
   "Which option would you use to publish a CommonJS module value?",
   "",
   "module.exports|Buffer|drain|process.nextTick",
   "module.exports — publish a CommonJS module value."
  ],
  [
   "Which option would you use to invoke a named package script?",
   "",
   "npm run|EventEmitter.once|Buffer|npm ci",
   "npm run — invoke a named package script."
  ],
  [
   "Which option would you use to represent a sequence of bytes?",
   "",
   "Buffer|process.nextTick|EventEmitter.once|npm ci",
   "Buffer — represent a sequence of bytes."
  ],
  [
   "Which API reads a file asynchronously?",
   "",
   "fs.promises.readFile|fs.readFileSync|JSON.parse",
   "The promises API returns a promise for file data."
  ],
  [
   "Which option would you use to measure seconds since process start?",
   "",
   "process.uptime()|process.pid|process.stdout|process.stdin",
   "Use process.uptime() to measure seconds since process start."
  ],
  [
   "Which option would you use to launch an external program?",
   "",
   "node:child_process|node:worker_threads|node:stream|node:os",
   "Use node:child_process to launch an external program."
  ],
  [
   "Which option would you use to run CPU-intensive JavaScript in parallel threads?",
   "",
   "node:worker_threads|node:stream|node:path|node:url",
   "Use node:worker_threads to run CPU-intensive JavaScript in parallel threads."
  ],
  [
   "Which option would you use to implement readable and writable pipelines?",
   "",
   "node:stream|node:path|node:os|node:worker_threads",
   "Use node:stream to implement readable and writable pipelines."
  ],
  [
   "Which option would you use to inspect operating system information?",
   "",
   "node:os|node:stream|node:url|node:events",
   "Use node:os to inspect operating system information."
  ],
  [
   "Which option would you use to set a desired exit status without forcing immediate termination?",
   "",
   "process.exitCode|process.stderr|process.env|process.pid",
   "Use process.exitCode to set a desired exit status without forcing immediate termination."
  ],
  [
   "Which option would you use to check assumptions in tests?",
   "",
   "node:assert|node:fs|node:events|node:path",
   "Use node:assert to check assumptions in tests."
  ],
  [
   "Which option would you use to write to the standard error stream?",
   "",
   "process.stderr|process.exitCode|process.uptime()|process.pid",
   "Use process.stderr to write to the standard error stream."
  ],
  [
   "Which option would you use to work with file system operations?",
   "",
   "node:fs|node:url|node:http|node:child_process",
   "Use node:fs to work with file system operations."
  ],
  [
   "Which option would you use to compress data with gzip?",
   "",
   "node:zlib|node:stream|node:events|node:assert",
   "Use node:zlib to compress data with gzip."
  ],
  [
   "Which option would you use to join and normalize file paths?",
   "",
   "node:path|node:events|node:fs|node:stream",
   "Use node:path to join and normalize file paths."
  ],
  [
   "Which option would you use to work with URL parsing and file URL conversion?",
   "",
   "node:url|node:zlib|node:path|node:stream",
   "Use node:url to work with URL parsing and file URL conversion."
  ],
  [
   "Which option would you use to create a plain HTTP server?",
   "",
   "node:http|node:os|node:zlib|node:assert",
   "Use node:http to create a plain HTTP server."
  ],
  [
   "Which option would you use to read the current process ID?",
   "",
   "process.pid|process.stderr|process.stdin|process.stdout",
   "Use process.pid to read the current process ID."
  ],
  [
   "You need to schedule a callback in the check phase. Which option fits?",
   "",
   "setImmediate|require.resolve|cluster|stream.pipeline",
   "setImmediate — schedule a callback in the check phase."
  ],
  [
   "What is the purpose of process.nextTick in this context?",
   "",
   "enqueue work before the event loop continues|resume writes after a stream signaled backpressure|subscribe for just the first emission|connect streams with error propagation",
   "process.nextTick — enqueue work before the event loop continues."
  ],
  [
   "You need to connect streams with error propagation. Which option fits?",
   "",
   "stream.pipeline|child_process.spawn|require.resolve|worker_threads",
   "stream.pipeline — connect streams with error propagation."
  ],
  [
   "Which option lets you resume writes after a stream signaled backpressure?",
   "",
   "drain|child_process.execFile|AbortSignal.timeout|highWaterMark",
   "drain — resume writes after a stream signaled backpressure."
  ],
  [
   "What is the purpose of highWaterMark in this context?",
   "",
   "configure a stream buffering threshold|connect streams with error propagation|let a timer stop keeping the process alive|schedule a callback in the check phase",
   "highWaterMark — configure a stream buffering threshold."
  ],
  [
   "Which option lets you propagate request state through asynchronous operations?",
   "",
   "AsyncLocalStorage|worker_threads|setImmediate|cluster",
   "AsyncLocalStorage — propagate request state through asynchronous operations."
  ],
  [
   "You need to subscribe for just the first emission. Which option fits?",
   "",
   "EventEmitter.once|unref|highWaterMark|require.resolve",
   "EventEmitter.once — subscribe for just the first emission."
  ],
  [
   "What is the purpose of worker_threads in this context?",
   "",
   "parallelize CPU work in the same process|create a signal that aborts after a delay|run an executable directly with buffered output by default|restrict public package entry points",
   "worker_threads — parallelize CPU work in the same process."
  ],
  [
   "You need to share a listening port across worker processes. Which option fits?",
   "",
   "cluster|worker_threads|highWaterMark|unref",
   "cluster — share a listening port across worker processes."
  ],
  [
   "Which option lets you launch a process with streaming output?",
   "",
   "child_process.spawn|setImmediate|worker_threads|require.resolve",
   "child_process.spawn — launch a process with streaming output."
  ],
  [
   "What is the purpose of child_process.execFile in this context?",
   "",
   "run an executable directly with buffered output by default|launch a process with streaming output|subscribe for just the first emission|schedule a callback in the check phase",
   "child_process.execFile — run an executable directly with buffered output by default."
  ],
  [
   "Which option lets you create a signal that aborts after a delay?",
   "",
   "AbortSignal.timeout|unref|cluster|child_process.spawn",
   "AbortSignal.timeout — create a signal that aborts after a delay."
  ],
  [
   "You need to let a timer stop keeping the process alive. Which option fits?",
   "",
   "unref|EventEmitter.once|child_process.execFile|stream.pipeline",
   "unref — let a timer stop keeping the process alive."
  ],
  [
   "What is the purpose of require.resolve in this context?",
   "",
   "locate a CommonJS module without executing it|create a signal that aborts after a delay|parallelize CPU work in the same process|launch a process with streaming output",
   "require.resolve — locate a CommonJS module without executing it."
  ],
  [
   "You need to restrict public package entry points. Which option fits?",
   "",
   "exports field|process.nextTick|stream.pipeline|setImmediate",
   "exports field — restrict public package entry points."
  ]
 ],
 [
  [
   "Which command displays unstaged tracked changes?",
   "",
   "git diff|git log|git branch",
   "git diff compares the working tree against the staging area by default."
  ],
  [
   "Stage this one file.",
   "git ___ Main.java",
   "add",
   "git add stages the current file content for the next commit."
  ],
  [
   "Which operation combines branch histories?",
   "",
   "merge|status|show",
   "A merge integrates another history into the current branch."
  ],
  [
   "Which option would you use to inspect staged and unstaged file names?",
   "",
   "git status|git clone|git blame|git push",
   "Use git status to inspect staged and unstaged file names."
  ],
  [
   "Which option would you use to copy an existing repository into a new directory?",
   "",
   "git clone|git stash|git commit|git fetch",
   "Use git clone to copy an existing repository into a new directory."
  ],
  [
   "Which option would you use to update remote-tracking branches without integrating the changes?",
   "",
   "git fetch|git init|git revert|git status",
   "Use git fetch to update remote-tracking branches without integrating the changes."
  ],
  [
   "Which option would you use to initialize an empty repository?",
   "",
   "git init|git fetch|git status|git stash",
   "Use git init to initialize an empty repository."
  ],
  [
   "Which option would you use to update remote references with local commits?",
   "",
   "git push|git clone|git log|git revert",
   "Use git push to update remote references with local commits."
  ],
  [
   "Which option would you use to record staged changes as a local snapshot?",
   "",
   "git commit|git revert|git blame|git clone",
   "Use git commit to record staged changes as a local snapshot."
  ],
  [
   "Which option would you use to display commit history?",
   "",
   "git log|git pull|git status|git fetch",
   "Use git log to display commit history."
  ],
  [
   "Which option would you use to inspect a commit and its patch?",
   "",
   "git show|git sparse-checkout|git reset --mixed|git commit --fixup",
   "git show — inspect a commit and its patch."
  ],
  [
   "Which option would you use to discard unstaged tracked edits to a path?",
   "",
   "git restore|git worktree|git merge --abort|git commit --fixup",
   "git restore — discard unstaged tracked edits to a path."
  ],
  [
   "Which option would you use to list local branches?",
   "",
   "git branch|git rerere|git worktree|git show",
   "git branch — list local branches."
  ],
  [
   "Which option would you use to change the current branch?",
   "",
   "git switch|git rerere|git rebase -i|git merge --no-ff",
   "git switch — change the current branch."
  ],
  [
   "Which option would you use to stage a file rename?",
   "",
   "git mv|git branch|git merge-base|git switch",
   "git mv — stage a file rename."
  ],
  [
   "Which option would you use to temporarily set aside local tracked changes?",
   "",
   "git stash|git blame|git fetch|git push",
   "Use git stash to temporarily set aside local tracked changes."
  ],
  [
   "Which option would you use to fetch and integrate changes into the current branch?",
   "",
   "git pull|git fetch|git log|git clone",
   "Use git pull to fetch and integrate changes into the current branch."
  ],
  [
   "Which option would you use to apply the change from a selected commit?",
   "",
   "git cherry-pick|git diff --staged|git branch -d|git switch -c",
   "Use git cherry-pick to apply the change from a selected commit."
  ],
  [
   "Which option would you use to list remotes with their URLs?",
   "",
   "git remote -v|git bisect|git commit --amend|git tag -a",
   "Use git remote -v to list remotes with their URLs."
  ],
  [
   "Which option would you use to replace the latest commit with a new version?",
   "",
   "git commit --amend|git bisect|git switch -c|git diff --staged",
   "Use git commit --amend to replace the latest commit with a new version."
  ],
  [
   "Which option would you use to delete a fully merged local branch?",
   "",
   "git branch -d|git diff --staged|git reflog|git bisect",
   "Use git branch -d to delete a fully merged local branch."
  ],
  [
   "Which option would you use to compare the index with HEAD?",
   "",
   "git diff --staged|git commit --amend|git branch -d|git cherry-pick",
   "Use git diff --staged to compare the index with HEAD."
  ],
  [
   "Which option would you use to create an annotated tag?",
   "",
   "git tag -a|git diff --staged|git commit --amend|git switch -c",
   "Use git tag -a to create an annotated tag."
  ],
  [
   "Which option would you use to replay a series of commits onto a new base?",
   "",
   "git rebase|git reflog|git commit --amend|git bisect",
   "Use git rebase to replay a series of commits onto a new base."
  ],
  [
   "Which option would you use to stop tracking a file while keeping its local copy?",
   "",
   "git rm --cached|git bisect|git switch -c|git diff --staged",
   "Use git rm --cached to stop tracking a file while keeping its local copy."
  ],
  [
   "Which option would you use to inspect past positions of local references?",
   "",
   "git reflog|git cherry-pick|git remote -v|git rebase",
   "Use git reflog to inspect past positions of local references."
  ],
  [
   "Which option would you use to create a branch and switch to it?",
   "",
   "git switch -c|git tag -a|git bisect|git cherry-pick",
   "Use git switch -c to create a branch and switch to it."
  ],
  [
   "Which option would you use to find a regression by testing intermediate commits?",
   "",
   "git bisect|git rebase|git switch -c|git commit --amend",
   "Use git bisect to find a regression by testing intermediate commits."
  ],
  [
   "Which option would you use to show the last relevant commit for each line?",
   "",
   "git blame|git stash|git pull|git clone",
   "Use git blame to show the last relevant commit for each line."
  ],
  [
   "Which option would you use to create a new commit undoing an earlier commit?",
   "",
   "git revert|git init|git stash|git clone",
   "Use git revert to create a new commit undoing an earlier commit."
  ],
  [
   "You need to add a second checkout sharing repository objects. Which option fits?",
   "",
   "git worktree|git sparse-checkout|git cat-file|git clean -n",
   "git worktree — add a second checkout sharing repository objects."
  ],
  [
   "What is the purpose of git rerere in this context?",
   "",
   "reuse a recorded conflict resolution|reset the index while retaining working files|move HEAD while preserving the index and working tree|preview removable untracked files",
   "git rerere — reuse a recorded conflict resolution."
  ],
  [
   "You need to reorder commits interactively. Which option fits?",
   "",
   "git rebase -i|git reset --mixed|git merge-base|git push --force-with-lease",
   "git rebase -i — reorder commits interactively."
  ],
  [
   "Which option lets you move HEAD while preserving the index and working tree?",
   "",
   "git reset --soft|git rev-parse|git push --force-with-lease|git merge --abort",
   "git reset --soft — move HEAD while preserving the index and working tree."
  ],
  [
   "What is the purpose of git reset --mixed in this context?",
   "",
   "reset the index while retaining working files|cancel an in-progress merge|reorder commits interactively|preview removable untracked files",
   "git reset --mixed — reset the index while retaining working files."
  ],
  [
   "Which option lets you force a merge commit instead of a fast forward?",
   "",
   "git merge --no-ff|git range-diff|git reset --mixed|git push --force-with-lease",
   "git merge --no-ff — force a merge commit instead of a fast forward."
  ],
  [
   "You need to cancel an in-progress merge. Which option fits?",
   "",
   "git merge --abort|git reset --soft|git rebase -i|git rerere",
   "git merge --abort — cancel an in-progress merge."
  ],
  [
   "What is the purpose of git push --force-with-lease in this context?",
   "",
   "protect an expected remote tip when rewriting history|limit which tracked paths populate the working tree|reorder commits interactively|reuse a recorded conflict resolution",
   "git push --force-with-lease — protect an expected remote tip when rewriting history."
  ],
  [
   "You need to compare revisions of a patch series. Which option fits?",
   "",
   "git range-diff|git commit --fixup|git reset --soft|git sparse-checkout",
   "git range-diff — compare revisions of a patch series."
  ],
  [
   "Which option lets you resolve a revision to an object ID?",
   "",
   "git rev-parse|git rerere|git worktree|git range-diff",
   "git rev-parse — resolve a revision to an object ID."
  ],
  [
   "What is the purpose of git cat-file in this context?",
   "",
   "inspect a raw Git object|add a second checkout sharing repository objects|protect an expected remote tip when rewriting history|resolve a revision to an object ID",
   "git cat-file — inspect a raw Git object."
  ],
  [
   "Which option lets you find a best common ancestor?",
   "",
   "git merge-base|git worktree|git merge --no-ff|git reset --soft",
   "git merge-base — find a best common ancestor."
  ],
  [
   "You need to limit which tracked paths populate the working tree. Which option fits?",
   "",
   "git sparse-checkout|git range-diff|git rerere|git merge --no-ff",
   "git sparse-checkout — limit which tracked paths populate the working tree."
  ],
  [
   "What is the purpose of git clean -n in this context?",
   "",
   "preview removable untracked files|move HEAD while preserving the index and working tree|prepare a correction for autosquash|force a merge commit instead of a fast forward",
   "git clean -n — preview removable untracked files."
  ],
  [
   "You need to prepare a correction for autosquash. Which option fits?",
   "",
   "git commit --fixup|git range-diff|git rev-parse|git cat-file",
   "git commit --fixup — prepare a correction for autosquash."
  ]
 ],
 [
  [
   "Which structure processes items first in, first out?",
   "",
   "Queue|Stack|Max heap",
   "A queue removes the oldest item first."
  ],
  [
   "How many edges does a tree with 12 vertices have?",
   "",
   "11",
   "A tree with n vertices has n minus one edges."
  ],
  [
   "Which search halves a sorted array repeatedly?",
   "",
   "Binary search|Linear search|Breadth-first search",
   "Binary search reduces the remaining search interval by half at each step."
  ],
  [
   "Which term matches this description?",
   "Map keys into buckets using a hash function.",
   "Hash table|Trie|Segment tree|Stack",
   "Hash table — map keys into buckets using a hash function."
  ],
  [
   "Which term matches this description?",
   "Maintain a complete binary tree with the smallest key at its root.",
   "Min heap|Adjacency matrix|Disjoint set|Trie",
   "Min heap — maintain a complete binary tree with the smallest key at its root."
  ],
  [
   "Which term matches this description?",
   "Insert and remove directly at either end.",
   "Deque|Stack|Segment tree|Circular buffer",
   "Deque — insert and remove directly at either end."
  ],
  [
   "Which term matches this description?",
   "Remove the last element pushed first.",
   "Stack|Circular buffer|Doubly linked list|Hash table",
   "Stack — remove the last element pushed first."
  ],
  [
   "Which term matches this description?",
   "Repeatedly move the smallest remaining element to the front.",
   "Selection sort|Insertion sort|Prim|Bellman-Ford",
   "Selection sort — repeatedly move the smallest remaining element to the front."
  ],
  [
   "Which term matches this description?",
   "Visit graph vertices in layers using a queue.",
   "Breadth-first search|Quicksort|Insertion sort|Bellman-Ford",
   "Breadth-first search — visit graph vertices in layers using a queue."
  ],
  [
   "Which term matches this description?",
   "Grow a sorted prefix by inserting the next element.",
   "Insertion sort|Dijkstra|Kruskal|Topological sort",
   "Insertion sort — grow a sorted prefix by inserting the next element."
  ],
  [
   "Which option would you use to access elements by position in constant time?",
   "",
   "Array|Linked list|Max heap|Tarjan SCC",
   "Array — access elements by position in constant time."
  ],
  [
   "Which option would you use to connect nodes via successor references?",
   "",
   "Linked list|B+ tree|Set|Suffix array",
   "Linked list — connect nodes via successor references."
  ],
  [
   "Which option would you use to organize lesser keys left and greater keys right?",
   "",
   "Binary search tree|Skip list|Path compression|Monotonic stack",
   "Binary search tree — organize lesser keys left and greater keys right."
  ],
  [
   "Which option would you use to keep the largest priority at the root?",
   "",
   "Max heap|Monotonic stack|Kahn algorithm|Linked list",
   "Max heap — keep the largest priority at the root."
  ],
  [
   "Which option would you use to enforce unique elements?",
   "",
   "Set|Binary search tree|LRU cache|Kahn algorithm",
   "Set — enforce unique elements."
  ],
  [
   "Which term matches this description?",
   "Explore one graph path before backtracking.",
   "Depth-first search|Topological sort|Merge sort|Quicksort",
   "Depth-first search — explore one graph path before backtracking."
  ],
  [
   "Which term matches this description?",
   "Grow one minimum spanning tree by adding the cheapest crossing edge.",
   "Prim|Selection sort|Dijkstra|Bellman-Ford",
   "Prim — grow one minimum spanning tree by adding the cheapest crossing edge."
  ],
  [
   "Which term matches this description?",
   "Aggregate ranges by recursively dividing intervals.",
   "Segment tree|Hash table|Doubly linked list|Adjacency matrix",
   "Segment tree — aggregate ranges by recursively dividing intervals."
  ],
  [
   "Which term matches this description?",
   "Build a minimum spanning tree by accepting globally sorted edges without cycles.",
   "Kruskal|Dijkstra|Bellman-Ford|Merge sort",
   "Kruskal — build a minimum spanning tree by accepting globally sorted edges without cycles."
  ],
  [
   "Which term matches this description?",
   "Recursively sort halves and combine ordered runs.",
   "Merge sort|Insertion sort|Prim|Bellman-Ford",
   "Merge sort — recursively sort halves and combine ordered runs."
  ],
  [
   "Which term matches this description?",
   "Keep subtree heights within one at every node of a binary search tree.",
   "AVL tree|Trie|Circular buffer|Deque",
   "AVL tree — keep subtree heights within one at every node of a binary search tree."
  ],
  [
   "Which term matches this description?",
   "Represent edges in a square table indexed by vertex pairs.",
   "Adjacency matrix|Circular buffer|Disjoint set|Doubly linked list",
   "Adjacency matrix — represent edges in a square table indexed by vertex pairs."
  ],
  [
   "Which term matches this description?",
   "Store strings along paths with shared prefixes.",
   "Trie|Stack|Doubly linked list|Hash table",
   "Trie — store strings along paths with shared prefixes."
  ],
  [
   "Which term matches this description?",
   "Compute shortest paths by settling the closest vertex with nonnegative edge weights.",
   "Dijkstra|Topological sort|Quicksort|Insertion sort",
   "Dijkstra — compute shortest paths by settling the closest vertex with nonnegative edge weights."
  ],
  [
   "Which term matches this description?",
   "Order a directed acyclic graph so prerequisites appear first.",
   "Topological sort|Depth-first search|Bellman-Ford|Prim",
   "Topological sort — order a directed acyclic graph so prerequisites appear first."
  ],
  [
   "Which term matches this description?",
   "Detect reachable negative cycles through repeated edge relaxation.",
   "Bellman-Ford|Prim|Dijkstra|Topological sort",
   "Bellman-Ford — detect reachable negative cycles through repeated edge relaxation."
  ],
  [
   "Which term matches this description?",
   "Traverse each node through explicit previous and next links.",
   "Doubly linked list|Segment tree|Circular buffer|Deque",
   "Doubly linked list — traverse each node through explicit previous and next links."
  ],
  [
   "Which term matches this description?",
   "Partition around a pivot and recursively sort partitions.",
   "Quicksort|Topological sort|Bellman-Ford|Kruskal",
   "Quicksort — partition around a pivot and recursively sort partitions."
  ],
  [
   "Which term matches this description?",
   "Merge components using union and find.",
   "Disjoint set|Doubly linked list|Deque|Min heap",
   "Disjoint set — merge components using union and find."
  ],
  [
   "Which term matches this description?",
   "Reuse bounded storage by wrapping indices.",
   "Circular buffer|Segment tree|Disjoint set|Doubly linked list",
   "Circular buffer — reuse bounded storage by wrapping indices."
  ],
  [
   "You need to maintain prefix sums via least significant set bits. Which option fits?",
   "",
   "Fenwick tree|Path compression|Lazy propagation|Tarjan SCC",
   "Fenwick tree — maintain prefix sums via least significant set bits."
  ],
  [
   "What is the purpose of Sparse table in this context?",
   "",
   "answer static range minima with overlapping power of two blocks|store records at linked leaves for range scans|order a DAG by removing zero-indegree vertices|flatten parent chains during union-find lookup",
   "Sparse table — answer static range minima with overlapping power of two blocks."
  ],
  [
   "You need to defer segment updates until descending. Which option fits?",
   "",
   "Lazy propagation|LRU cache|Monotonic stack|Bloom filter",
   "Lazy propagation — defer segment updates until descending."
  ],
  [
   "Which option lets you flatten parent chains during union-find lookup?",
   "",
   "Path compression|LRU cache|Huffman coding|Monotonic stack",
   "Path compression — flatten parent chains during union-find lookup."
  ],
  [
   "What is the purpose of Kahn algorithm in this context?",
   "",
   "order a DAG by removing zero-indegree vertices|find next greater elements in linear time|avoid rechecking matched characters using prefix lengths|evict the entry unused for the longest time",
   "Kahn algorithm — order a DAG by removing zero-indegree vertices."
  ],
  [
   "Which option lets you identify strongly connected components using low links?",
   "",
   "Tarjan SCC|Huffman coding|Skip list|Lazy propagation",
   "Tarjan SCC — identify strongly connected components using low links."
  ],
  [
   "You need to compute all pair distances by allowing intermediate vertices. Which option fits?",
   "",
   "Floyd-Warshall|Tarjan SCC|KMP|Path compression",
   "Floyd-Warshall — compute all pair distances by allowing intermediate vertices."
  ],
  [
   "What is the purpose of KMP in this context?",
   "",
   "avoid rechecking matched characters using prefix lengths|find next greater elements in linear time|flatten parent chains during union-find lookup|store sorted starting positions of string suffixes",
   "KMP — avoid rechecking matched characters using prefix lengths."
  ],
  [
   "You need to find next greater elements in linear time. Which option fits?",
   "",
   "Monotonic stack|Kahn algorithm|Suffix array|LRU cache",
   "Monotonic stack — find next greater elements in linear time."
  ],
  [
   "Which option lets you test probable membership allowing false positives?",
   "",
   "Bloom filter|Kahn algorithm|Suffix array|Fenwick tree",
   "Bloom filter — test probable membership allowing false positives."
  ],
  [
   "What is the purpose of Skip list in this context?",
   "",
   "accelerate ordered search using randomized layers|answer static range minima with overlapping power of two blocks|store sorted starting positions of string suffixes|evict the entry unused for the longest time",
   "Skip list — accelerate ordered search using randomized layers."
  ],
  [
   "Which option lets you store sorted starting positions of string suffixes?",
   "",
   "Suffix array|Huffman coding|Tarjan SCC|Kahn algorithm",
   "Suffix array — store sorted starting positions of string suffixes."
  ],
  [
   "You need to store records at linked leaves for range scans. Which option fits?",
   "",
   "B+ tree|LRU cache|Fenwick tree|Tarjan SCC",
   "B+ tree — store records at linked leaves for range scans."
  ],
  [
   "What is the purpose of LRU cache in this context?",
   "",
   "evict the entry unused for the longest time|store sorted starting positions of string suffixes|find next greater elements in linear time|compute all pair distances by allowing intermediate vertices",
   "LRU cache — evict the entry unused for the longest time."
  ],
  [
   "You need to merge least frequent nodes into a prefix code. Which option fits?",
   "",
   "Huffman coding|Path compression|Skip list|Sparse table",
   "Huffman coding — merge least frequent nodes into a prefix code."
  ]
 ],
 [
  [
   "What protects referential integrity?",
   "",
   "Foreign key|View|Sort order",
   "A foreign key links values to a referenced key."
  ],
  [
   "Undo an uncommitted transaction.",
   "___;",
   "ROLLBACK",
   "ROLLBACK discards uncommitted changes in the transaction."
  ],
  [
   "Which property means all or nothing?",
   "",
   "Atomicity|Durability|Isolation",
   "Atomicity ensures a transaction completes as one unit or is rolled back."
  ],
  [
   "Which option would you use to reject missing values for an individual column?",
   "",
   "NOT NULL|Surrogate key|View|CHECK",
   "Use NOT NULL to reject missing values for an individual column."
  ],
  [
   "Which option would you use to identify a key formed from multiple attributes?",
   "",
   "Composite key|DEFAULT|NOT NULL|Surrogate key",
   "Use Composite key to identify a key formed from multiple attributes."
  ],
  [
   "Which option would you use to supply a value when a column is omitted?",
   "",
   "DEFAULT|NOT NULL|Composite key|Schema",
   "Use DEFAULT to supply a value when a column is omitted."
  ],
  [
   "Which option would you use to speed up lookups using a secondary access structure?",
   "",
   "Index|DEFAULT|Primary key|Schema",
   "Use Index to speed up lookups using a secondary access structure."
  ],
  [
   "Which term matches this description?",
   "Make a successful transaction permanent.",
   "COMMIT|Dirty read|Non-repeatable read|BCNF",
   "COMMIT — make a successful transaction permanent."
  ],
  [
   "Which option would you use to describe the logical structure of database objects?",
   "",
   "Schema|CHECK|Candidate key|View",
   "Use Schema to describe the logical structure of database objects."
  ],
  [
   "Which option would you use to designate the main unique non-null row identifier?",
   "",
   "Primary key|Composite key|NOT NULL|Trigger",
   "Use Primary key to designate the main unique non-null row identifier."
  ],
  [
   "Which option would you use to represent a department with many employees?",
   "",
   "One-to-many|Fourth normal form|Hash partitioning|Bitmap index",
   "One-to-many — represent a department with many employees."
  ],
  [
   "Which option would you use to resolve a many-to-many relationship?",
   "",
   "Junction table|Bitmap index|Optimistic concurrency|Fourth normal form",
   "Junction table — resolve a many-to-many relationship."
  ],
  [
   "Which option would you use to eliminate repeating groups?",
   "",
   "First normal form|Covering index|Optimistic concurrency|MVCC",
   "First normal form — eliminate repeating groups."
  ],
  [
   "Which option would you use to reject duplicate non-null key values?",
   "",
   "Unique constraint|Fourth normal form|MVCC|Covering index",
   "Unique constraint — reject duplicate non-null key values."
  ],
  [
   "Which option would you use to remove dependent rows automatically?",
   "",
   "Cascade delete|Strict two-phase locking|Write skew|Covering index",
   "Cascade delete — remove dependent rows automatically."
  ],
  [
   "Which term matches this description?",
   "Require every determinant of a nontrivial functional dependency to be a superkey.",
   "BCNF|Consistency|SAVEPOINT|Non-repeatable read",
   "BCNF — require every determinant of a nontrivial functional dependency to be a superkey."
  ],
  [
   "Which term matches this description?",
   "Preserve committed changes across a crash.",
   "Durability|Dirty read|BCNF|Consistency",
   "Durability — preserve committed changes across a crash."
  ],
  [
   "Which term matches this description?",
   "Mark a position for partial transaction rollback.",
   "SAVEPOINT|Second normal form|Isolation|Dirty read",
   "SAVEPOINT — mark a position for partial transaction rollback."
  ],
  [
   "Which term matches this description?",
   "Read the same row twice and see changed values.",
   "Non-repeatable read|Phantom read|BCNF|COMMIT",
   "Non-repeatable read — read the same row twice and see changed values."
  ],
  [
   "Which option would you use to enforce an expression such as price greater than zero?",
   "",
   "CHECK|NOT NULL|View|Schema",
   "Use CHECK to enforce an expression such as price greater than zero."
  ],
  [
   "Which option would you use to describe any minimal set of attributes that uniquely identifies a row?",
   "",
   "Candidate key|View|NOT NULL|Trigger",
   "Use Candidate key to describe any minimal set of attributes that uniquely identifies a row."
  ],
  [
   "Which term matches this description?",
   "Remove partial dependencies of non-prime attributes on candidate keys after first normal form.",
   "Second normal form|Dirty read|Deadlock|Consistency",
   "Second normal form — remove partial dependencies of non-prime attributes on candidate keys after first normal form."
  ],
  [
   "Which term matches this description?",
   "Observe a change another transaction has not committed.",
   "Dirty read|Non-repeatable read|COMMIT|Isolation",
   "Dirty read — observe a change another transaction has not committed."
  ],
  [
   "Which option would you use to run a database action automatically on a row event?",
   "",
   "Trigger|Schema|Surrogate key|NOT NULL",
   "Use Trigger to run a database action automatically on a row event."
  ],
  [
   "Which option would you use to identify rows using an artificial identifier without business meaning?",
   "",
   "Surrogate key|Trigger|Candidate key|Index",
   "Use Surrogate key to identify rows using an artificial identifier without business meaning."
  ],
  [
   "Which term matches this description?",
   "Control how concurrent transactions observe each other.",
   "Isolation|COMMIT|Dirty read|BCNF",
   "Isolation — control how concurrent transactions observe each other."
  ],
  [
   "Which term matches this description?",
   "Wait indefinitely in a cycle of conflicting locks without intervention.",
   "Deadlock|SAVEPOINT|Isolation|Non-repeatable read",
   "Deadlock — wait indefinitely in a cycle of conflicting locks without intervention."
  ],
  [
   "Which term matches this description?",
   "Require transactions to preserve database invariants.",
   "Consistency|Durability|Deadlock|Isolation",
   "Consistency — require transactions to preserve database invariants."
  ],
  [
   "Which term matches this description?",
   "Repeat a predicate query and see new matching rows.",
   "Phantom read|Dirty read|Isolation|Deadlock",
   "Phantom read — repeat a predicate query and see new matching rows."
  ],
  [
   "Which option would you use to expose a stored query as a virtual table?",
   "",
   "View|DEFAULT|Primary key|NOT NULL",
   "Use View to expose a stored query as a virtual table."
  ],
  [
   "You need to serve snapshots from multiple row versions. Which option fits?",
   "",
   "MVCC|Hash partitioning|Lost update|Write-ahead logging",
   "MVCC — serve snapshots from multiple row versions."
  ],
  [
   "What is the purpose of Write-ahead logging in this context?",
   "",
   "persist log records before corresponding dirty pages|serve snapshots from multiple row versions|violate a shared invariant by updating disjoint rows|answer a query using only indexed columns",
   "Write-ahead logging — persist log records before corresponding dirty pages."
  ],
  [
   "You need to coordinate distributed prepare and commit votes. Which option fits?",
   "",
   "Two-phase commit|Write-ahead logging|MVCC|Hash partitioning",
   "Two-phase commit — coordinate distributed prepare and commit votes."
  ],
  [
   "Which option lets you hold exclusive locks through transaction end?",
   "",
   "Strict two-phase locking|Serializable|Fourth normal form|Write skew",
   "Strict two-phase locking — hold exclusive locks through transaction end."
  ],
  [
   "What is the purpose of Serializable in this context?",
   "",
   "guarantee equivalence to some serial execution|split records by ordered boundary values|overwrite a concurrent update using stale data|persist a derived query result for refresh",
   "Serializable — guarantee equivalence to some serial execution."
  ],
  [
   "Which option lets you violate a shared invariant by updating disjoint rows?",
   "",
   "Write skew|Bitmap index|Serializable|MVCC",
   "Write skew — violate a shared invariant by updating disjoint rows."
  ],
  [
   "You need to overwrite a concurrent update using stale data. Which option fits?",
   "",
   "Lost update|Lock escalation|Fourth normal form|Materialized view",
   "Lost update — overwrite a concurrent update using stale data."
  ],
  [
   "What is the purpose of Optimistic concurrency in this context?",
   "",
   "check a version before committing a write|guarantee equivalence to some serial execution|encode matches as bit vectors|hold exclusive locks through transaction end",
   "Optimistic concurrency — check a version before committing a write."
  ],
  [
   "You need to replace many fine locks with a coarse lock. Which option fits?",
   "",
   "Lock escalation|Serializable|Hash partitioning|MVCC",
   "Lock escalation — replace many fine locks with a coarse lock."
  ],
  [
   "Which option lets you answer a query using only indexed columns?",
   "",
   "Covering index|MVCC|Optimistic concurrency|Hash partitioning",
   "Covering index — answer a query using only indexed columns."
  ],
  [
   "What is the purpose of Bitmap index in this context?",
   "",
   "encode matches as bit vectors|answer a query using only indexed columns|serve snapshots from multiple row versions|persist a derived query result for refresh",
   "Bitmap index — encode matches as bit vectors."
  ],
  [
   "Which option lets you distribute keys by a hash value?",
   "",
   "Hash partitioning|Lock escalation|Strict two-phase locking|Materialized view",
   "Hash partitioning — distribute keys by a hash value."
  ],
  [
   "You need to split records by ordered boundary values. Which option fits?",
   "",
   "Range partitioning|Write skew|Materialized view|Optimistic concurrency",
   "Range partitioning — split records by ordered boundary values."
  ],
  [
   "What is the purpose of Materialized view in this context?",
   "",
   "persist a derived query result for refresh|eliminate nontrivial multivalued dependencies on non-superkeys|coordinate distributed prepare and commit votes|split records by ordered boundary values",
   "Materialized view — persist a derived query result for refresh."
  ],
  [
   "You need to eliminate nontrivial multivalued dependencies on non-superkeys. Which option fits?",
   "",
   "Fourth normal form|Serializable|Materialized view|Lock escalation",
   "Fourth normal form — eliminate nontrivial multivalued dependencies on non-superkeys."
  ]
 ],
 [
  [
   "Which scheduling algorithm uses a time quantum?",
   "",
   "Round robin|First come first served|Non-preemptive shortest job first",
   "Round robin rotates runnable tasks after a time slice."
  ],
  [
   "How many 4 KiB pages hold 16 KiB?",
   "",
   "4",
   "Divide total bytes by the page size."
  ],
  [
   "Which term matches this description?",
   "Load the operating system kernel at startup.",
   "Bootloader|Page table|Counting semaphore|Program counter",
   "Bootloader — load the operating system kernel at startup."
  ],
  [
   "Which term matches this description?",
   "Pass a stream of bytes between processes through a kernel buffer.",
   "Pipe|Inode|Barrier|Program counter",
   "Pipe — pass a stream of bytes between processes through a kernel buffer."
  ],
  [
   "Which term matches this description?",
   "Save one execution state and restore another.",
   "Context switch|Thrashing|Page fault|Preemption",
   "Context switch — save one execution state and restore another."
  ],
  [
   "Which term matches this description?",
   "Request a kernel service from user code.",
   "System call|Copy on write|Aging|Spooling",
   "System call — request a kernel service from user code."
  ],
  [
   "Which term matches this description?",
   "Notify the processor of an asynchronous device event.",
   "Interrupt|Page fault|System call|Thrashing",
   "Interrupt — notify the processor of an asynchronous device event."
  ],
  [
   "Which term matches this description?",
   "Hold runnable tasks waiting for CPU time.",
   "Ready queue|Program counter|Barrier|Dispatcher",
   "Ready queue — hold runnable tasks waiting for CPU time."
  ],
  [
   "Which term matches this description?",
   "Raise an exception on an access to a nonresident virtual page.",
   "Page fault|Copy on write|Context switch|Fragmentation",
   "Page fault — raise an exception on an access to a nonresident virtual page."
  ],
  [
   "Which term matches this description?",
   "Hold the address of the next instruction in a simple processor.",
   "Program counter|Ready queue|Mutex|Page table",
   "Program counter — hold the address of the next instruction in a simple processor."
  ],
  [
   "Which option would you use to provide an isolated running program instance?",
   "",
   "Process|DMA|Demand paging|Zombie process",
   "Process — provide an isolated running program instance."
  ],
  [
   "Which option would you use to share an address space with other execution units?",
   "",
   "Thread|Banker algorithm|Shell|NUMA affinity",
   "Thread — share an address space with other execution units."
  ],
  [
   "Which option would you use to manage privileged access to hardware?",
   "",
   "Kernel|NUMA affinity|Spinlock|Journaling",
   "Kernel — manage privileged access to hardware."
  ],
  [
   "Which option would you use to interpret command lines?",
   "",
   "Shell|Demand paging|Kernel|NUMA affinity",
   "Shell — interpret command lines."
  ],
  [
   "Which option would you use to identify an open resource by a process-local integer?",
   "",
   "File descriptor|Futex|Journaling|Shell",
   "File descriptor — identify an open resource by a process-local integer."
  ],
  [
   "What is a circular wait for resources with no progress?",
   "",
   "Deadlock|Context switch|Cache hit",
   "Deadlocked tasks wait for resources that the blocked tasks cannot release."
  ],
  [
   "Which term matches this description?",
   "Cache recent virtual address translations.",
   "TLB|Barrier|Page table|Counting semaphore",
   "TLB — cache recent virtual address translations."
  ],
  [
   "Which term matches this description?",
   "Hold Unix file metadata and references to data blocks.",
   "Inode|Counting semaphore|Pipe|Ready queue",
   "Inode — hold Unix file metadata and references to data blocks."
  ],
  [
   "Which term matches this description?",
   "Gradually increase the priority of waiting jobs.",
   "Aging|Fragmentation|Context switch|System call",
   "Aging — gradually increase the priority of waiting jobs."
  ],
  [
   "Which term matches this description?",
   "Transfer CPU control to a selected task.",
   "Dispatcher|Mutex|Ready queue|TLB",
   "Dispatcher — transfer CPU control to a selected task."
  ],
  [
   "Which term matches this description?",
   "Queue output for a slower peripheral such as a printer.",
   "Spooling|System call|Page fault|Aging",
   "Spooling — queue output for a slower peripheral such as a printer."
  ],
  [
   "Which term matches this description?",
   "Wait until all participating threads reach a synchronization point.",
   "Barrier|Inode|Dispatcher|Counting semaphore",
   "Barrier — wait until all participating threads reach a synchronization point."
  ],
  [
   "Which term matches this description?",
   "Postpone a ready process indefinitely while others run.",
   "Starvation|System call|Spooling|Interrupt",
   "Starvation — postpone a ready process indefinitely while others run."
  ],
  [
   "Which term matches this description?",
   "Share a page until a write requires a private copy.",
   "Copy on write|Context switch|System call|Spooling",
   "Copy on write — share a page until a write requires a private copy."
  ],
  [
   "Which term matches this description?",
   "Map virtual pages to physical frames.",
   "Page table|Barrier|Inode|Program counter",
   "Page table — map virtual pages to physical frames."
  ],
  [
   "Which term matches this description?",
   "Protect a critical section with an ownership-based lock.",
   "Mutex|Ready queue|Barrier|Program counter",
   "Mutex — protect a critical section with an ownership-based lock."
  ],
  [
   "Which term matches this description?",
   "Waste memory through unusable gaps or allocation slack.",
   "Fragmentation|Aging|System call|Preemption",
   "Fragmentation — waste memory through unusable gaps or allocation slack."
  ],
  [
   "Which term matches this description?",
   "Spend most execution time moving pages in and out of memory.",
   "Thrashing|Preemption|Page fault|Fragmentation",
   "Thrashing — spend most execution time moving pages in and out of memory."
  ],
  [
   "Which term matches this description?",
   "Take the processor away from a running task.",
   "Preemption|Aging|System call|Thrashing",
   "Preemption — take the processor away from a running task."
  ],
  [
   "Which term matches this description?",
   "Track permits for multiple instances of a resource.",
   "Counting semaphore|Program counter|Bootloader|Mutex",
   "Counting semaphore — track permits for multiple instances of a resource."
  ],
  [
   "You need to boost a lock owner blocking a higher priority thread. Which option fits?",
   "",
   "Priority inheritance|Banker algorithm|NUMA affinity|Clock algorithm",
   "Priority inheritance — boost a lock owner blocking a higher priority thread."
  ],
  [
   "What is the purpose of Banker algorithm in this context?",
   "",
   "check safe resource allocation sequences|load a page only upon access|survive a parent that exits first|keep tasks near local memory banks",
   "Banker algorithm — check safe resource allocation sequences."
  ],
  [
   "You need to estimate pages active in a recent interval. Which option fits?",
   "",
   "Working set|Futex|Priority inheritance|Clock algorithm",
   "Working set — estimate pages active in a recent interval."
  ],
  [
   "Which option lets you approximate LRU using reference bits?",
   "",
   "Clock algorithm|DMA|Futex|Priority inheritance",
   "Clock algorithm — approximate LRU using reference bits."
  ],
  [
   "What is the purpose of Belady anomaly in this context?",
   "",
   "increase FIFO faults by adding frames|record filesystem changes for crash recovery|sleep until signaled while atomically releasing a mutex|invalidate cached mappings on other processors",
   "Belady anomaly — increase FIFO faults by adding frames."
  ],
  [
   "Which option lets you load a page only upon access?",
   "",
   "Demand paging|Banker algorithm|Futex|Orphan process",
   "Demand paging — load a page only upon access."
  ],
  [
   "You need to invalidate cached mappings on other processors. Which option fits?",
   "",
   "TLB shootdown|Zombie process|NUMA affinity|Clock algorithm",
   "TLB shootdown — invalidate cached mappings on other processors."
  ],
  [
   "What is the purpose of DMA in this context?",
   "",
   "transfer device data without CPU copying each word|keep tasks near local memory banks|invalidate cached mappings on other processors|block a Linux thread on a contended userspace word",
   "DMA — transfer device data without CPU copying each word."
  ],
  [
   "You need to busy wait for a short critical section. Which option fits?",
   "",
   "Spinlock|Journaling|Orphan process|Working set",
   "Spinlock — busy wait for a short critical section."
  ],
  [
   "Which option lets you block a Linux thread on a contended userspace word?",
   "",
   "Futex|Clock algorithm|Orphan process|Journaling",
   "Futex — block a Linux thread on a contended userspace word."
  ],
  [
   "What is the purpose of Condition variable in this context?",
   "",
   "sleep until signaled while atomically releasing a mutex|approximate LRU using reference bits|estimate pages active in a recent interval|invalidate cached mappings on other processors",
   "Condition variable — sleep until signaled while atomically releasing a mutex."
  ],
  [
   "Which option lets you keep tasks near local memory banks?",
   "",
   "NUMA affinity|Futex|Working set|Clock algorithm",
   "NUMA affinity — keep tasks near local memory banks."
  ],
  [
   "You need to retain exit status until a parent waits. Which option fits?",
   "",
   "Zombie process|Demand paging|Futex|Journaling",
   "Zombie process — retain exit status until a parent waits."
  ],
  [
   "What is the purpose of Orphan process in this context?",
   "",
   "survive a parent that exits first|increase FIFO faults by adding frames|load a page only upon access|approximate LRU using reference bits",
   "Orphan process — survive a parent that exits first."
  ],
  [
   "You need to record filesystem changes for crash recovery. Which option fits?",
   "",
   "Journaling|Spinlock|NUMA affinity|Futex",
   "Journaling — record filesystem changes for crash recovery."
  ]
 ],
 [
  [
   "Which protocol resolves domain names to addresses?",
   "",
   "DNS|SMTP|FTP",
   "DNS maps names to records including IPv4 and IPv6 addresses."
  ],
  [
   "How many bits are in an IPv4 address?",
   "",
   "32",
   "IPv4 uses four octets of eight bits each."
  ],
  [
   "Which transport provides an ordered reliable byte stream?",
   "",
   "TCP|UDP|IP",
   "TCP sequences and retransmits data to deliver an ordered stream."
  ],
  [
   "Which option would you use to lease network addresses and configuration to clients?",
   "",
   "DHCP|ICMP|BGP|NTP",
   "Use DHCP to lease network addresses and configuration to clients."
  ],
  [
   "Which term matches this description?",
   "Provide the next hop when no more specific route matches.",
   "Default gateway|MTU|Subnet mask|Ethernet switch",
   "Default gateway — provide the next hop when no more specific route matches."
  ],
  [
   "Which term matches this description?",
   "Forward local frames using learned MAC addresses.",
   "Ethernet switch|Loopback|VLAN|MTU",
   "Ethernet switch — forward local frames using learned MAC addresses."
  ],
  [
   "Which option would you use to transfer outgoing email between servers?",
   "",
   "SMTP|OSPF|DHCP|NTP",
   "Use SMTP to transfer outgoing email between servers."
  ],
  [
   "Which term matches this description?",
   "Distinguish network and host bits in IPv4.",
   "Subnet mask|TTL|Port number|VLAN",
   "Subnet mask — distinguish network and host bits in IPv4."
  ],
  [
   "Which option would you use to send independent transport datagrams without built-in delivery guarantees?",
   "",
   "UDP|HTTP|NTP|BGP",
   "Use UDP to send independent transport datagrams without built-in delivery guarantees."
  ],
  [
   "Which term matches this description?",
   "Forward IP packets between networks.",
   "Router|NAT|Repeater|Subnet mask",
   "Router — forward IP packets between networks."
  ],
  [
   "Which option would you use to connect devices within a local site?",
   "",
   "LAN|802.1Q|Slow start|Multicast",
   "LAN — connect devices within a local site."
  ],
  [
   "Which option would you use to span geographically separated sites?",
   "",
   "WAN|SACK|HTTPS|Bandwidth",
   "WAN — span geographically separated sites."
  ],
  [
   "Which option would you use to identify an Ethernet interface at layer two?",
   "",
   "MAC address|IPv6 NDP|Path MTU discovery|LAN",
   "MAC address — identify an Ethernet interface at layer two."
  ],
  [
   "Which option would you use to carry web traffic over TLS?",
   "",
   "HTTPS|Longest prefix match|WAN|Bandwidth",
   "HTTPS — carry web traffic over TLS."
  ],
  [
   "Which option would you use to describe nominal channel capacity?",
   "",
   "Bandwidth|LACP|CIDR|Path MTU discovery",
   "Bandwidth — describe nominal channel capacity."
  ],
  [
   "Which term matches this description?",
   "Separate logical broadcast domains on shared switches.",
   "VLAN|Router|MTU|NAT",
   "VLAN — separate logical broadcast domains on shared switches."
  ],
  [
   "Which term matches this description?",
   "Specify the largest network layer packet a link can carry without fragmentation.",
   "MTU|Default gateway|Subnet mask|Router",
   "MTU — specify the largest network layer packet a link can carry without fragmentation."
  ],
  [
   "Which option would you use to carry IP diagnostic messages such as echo requests?",
   "",
   "ICMP|SMTP|DHCP|ARP",
   "Use ICMP to carry IP diagnostic messages such as echo requests."
  ],
  [
   "Which term matches this description?",
   "Limit the number of hops an IPv4 packet can travel.",
   "TTL|Repeater|NAT|Ethernet switch",
   "TTL — limit the number of hops an IPv4 packet can travel."
  ],
  [
   "Which option would you use to exchange routing information between autonomous systems?",
   "",
   "BGP|SMTP|ARP|UDP",
   "Use BGP to exchange routing information between autonomous systems."
  ],
  [
   "Which term matches this description?",
   "Regenerate signals at the physical layer.",
   "Repeater|TTL|Port number|Loopback",
   "Repeater — regenerate signals at the physical layer."
  ],
  [
   "Which option would you use to discover the local link address corresponding to an IPv4 address?",
   "",
   "ARP|NTP|ICMP|UDP",
   "Use ARP to discover the local link address corresponding to an IPv4 address."
  ],
  [
   "Which term matches this description?",
   "Translate network addresses at a network boundary.",
   "NAT|TTL|Ethernet switch|MTU",
   "NAT — translate network addresses at a network boundary."
  ],
  [
   "Which term matches this description?",
   "Send traffic back to the same host for local testing.",
   "Loopback|VLAN|Router|TTL",
   "Loopback — send traffic back to the same host for local testing."
  ],
  [
   "Which term matches this description?",
   "Identify a transport endpoint on a host.",
   "Port number|Default gateway|Repeater|Ethernet switch",
   "Port number — identify a transport endpoint on a host."
  ],
  [
   "Which option would you use to synchronize clocks across a network?",
   "",
   "NTP|OSPF|IMAP|ARP",
   "Use NTP to synchronize clocks across a network."
  ],
  [
   "Which option would you use to exchange web requests and responses at the application layer?",
   "",
   "HTTP|ICMP|NTP|IMAP",
   "Use HTTP to exchange web requests and responses at the application layer."
  ],
  [
   "Which option would you use to provide a remote command-line session over an encrypted channel?",
   "",
   "SSH|HTTP|NTP|IMAP",
   "Use SSH to provide a remote command-line session over an encrypted channel."
  ],
  [
   "Which option would you use to compute internal routes using link-state advertisements?",
   "",
   "OSPF|IMAP|SSH|UDP",
   "Use OSPF to compute internal routes using link-state advertisements."
  ],
  [
   "Which option would you use to synchronize mailbox folders with a server?",
   "",
   "IMAP|SSH|BGP|HTTP",
   "Use IMAP to synchronize mailbox folders with a server."
  ],
  [
   "You need to choose the most specific matching route. Which option fits?",
   "",
   "Longest prefix match|802.1Q|Multicast|CIDR",
   "Longest prefix match — choose the most specific matching route."
  ],
  [
   "What is the purpose of CIDR in this context?",
   "",
   "represent address blocks using prefix lengths|avoid advertising a learned route back through its source interface|multiplex reliable streams over UDP|resend a missing TCP segment after duplicate acknowledgments",
   "CIDR — represent address blocks using prefix lengths."
  ],
  [
   "You need to prevent loops among bridged Ethernet links. Which option fits?",
   "",
   "STP|QUIC|Longest prefix match|Path MTU discovery",
   "STP — prevent loops among bridged Ethernet links."
  ],
  [
   "Which option lets you carry VLAN tags in Ethernet frames?",
   "",
   "802.1Q|LACP|SACK|Anycast",
   "802.1Q — carry VLAN tags in Ethernet frames."
  ],
  [
   "What is the purpose of LACP in this context?",
   "",
   "negotiate aggregated links|multiplex reliable streams over UDP|carry VLAN tags in Ethernet frames|determine the largest unfragmented packet along a route",
   "LACP — negotiate aggregated links."
  ],
  [
   "Which option lets you report noncontiguous blocks received by TCP?",
   "",
   "SACK|Longest prefix match|Slow start|Receive window",
   "SACK — report noncontiguous blocks received by TCP."
  ],
  [
   "You need to grow a TCP congestion window rapidly after startup. Which option fits?",
   "",
   "Slow start|STP|QUIC|802.1Q",
   "Slow start — grow a TCP congestion window rapidly after startup."
  ],
  [
   "What is the purpose of Fast retransmit in this context?",
   "",
   "resend a missing TCP segment after duplicate acknowledgments|carry VLAN tags in Ethernet frames|resolve neighbor link addresses using ICMPv6|choose the most specific matching route",
   "Fast retransmit — resend a missing TCP segment after duplicate acknowledgments."
  ],
  [
   "You need to advertise available TCP receiver capacity. Which option fits?",
   "",
   "Receive window|SACK|Split horizon|Anycast",
   "Receive window — advertise available TCP receiver capacity."
  ],
  [
   "Which option lets you determine the largest unfragmented packet along a route?",
   "",
   "Path MTU discovery|CIDR|QUIC|Slow start",
   "Path MTU discovery — determine the largest unfragmented packet along a route."
  ],
  [
   "What is the purpose of Anycast in this context?",
   "",
   "route a shared address to a nearby service instance|negotiate aggregated links|multiplex reliable streams over UDP|represent address blocks using prefix lengths",
   "Anycast — route a shared address to a nearby service instance."
  ],
  [
   "Which option lets you deliver packets to a subscribed group?",
   "",
   "Multicast|Split horizon|Longest prefix match|QUIC",
   "Multicast — deliver packets to a subscribed group."
  ],
  [
   "You need to resolve neighbor link addresses using ICMPv6. Which option fits?",
   "",
   "IPv6 NDP|Path MTU discovery|802.1Q|Longest prefix match",
   "IPv6 NDP — resolve neighbor link addresses using ICMPv6."
  ],
  [
   "What is the purpose of QUIC in this context?",
   "",
   "multiplex reliable streams over UDP|prevent loops among bridged Ethernet links|carry VLAN tags in Ethernet frames|deliver packets to a subscribed group",
   "QUIC — multiplex reliable streams over UDP."
  ],
  [
   "You need to avoid advertising a learned route back through its source interface. Which option fits?",
   "",
   "Split horizon|Anycast|STP|Slow start",
   "Split horizon — avoid advertising a learned route back through its source interface."
  ]
 ]
];
