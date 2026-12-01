// import { useReducer } from "react";

// type OrderStatus = "pending" | "shipped" | "delivered";

// type OrderState = {
//   status: OrderStatus;
//   message: string;
// };

// type OrderAction = { type: "SHIP" } | { type: "DELIVER" } | { type: "RESET" };

// const initialState: OrderState = {
//   status: "pending",
//   message: "Your order is being prepared.",
// };

// function orderReducer(state: OrderState, action: OrderAction): OrderState {
//   switch (action.type) {
//     case "SHIP":
//       if (state.status !== "pending") {
//         return state;
//       }

//       return {
//         status: "shipped",
//         message: "Your order is on the way.",
//       };

//     case "DELIVER":
//       if (state.status !== "shipped") {
//         return state;
//       }

//       return {
//         status: "delivered",
//         message: "Your order has been delivered.",
//       };

//     case "RESET":
//       return initialState;

//     default:
//       return state;
//   }
// }

// function App() {
//   const [state, dispatch] = useReducer(orderReducer, initialState);

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
//       <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//         <p className="text-sm font-medium text-slate-500">ORDER STATUS</p>

//         <h1 className="mt-2 text-2xl font-bold capitalize text-slate-900">
//           {state.status}
//         </h1>

//         <p className="mt-2 text-slate-600">{state.message}</p>

//         <div className="mt-6 flex flex-wrap gap-3">
//           <button
//             type="button"
//             onClick={() => dispatch({ type: "SHIP" })}
//             disabled={state.status !== "pending"}
//             className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Mark Shipped
//           </button>

//           <button
//             type="button"
//             onClick={() => dispatch({ type: "DELIVER" })}
//             disabled={state.status !== "shipped"}
//             className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Mark Delivered
//           </button>

//           <button
//             type="button"
//             onClick={() => dispatch({ type: "RESET" })}
//             className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//           >
//             Reset
//           </button>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default App;

// import FeatureCard from "./components/FeatureCard";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
//         <FeatureCard title="Fast Performance">
//           <p>Optimized components help deliver a responsive user experience.</p>

//           <ul className="list-disc pl-6">
//             <li>Learn React fundamentals.</li>
//             <li>Build practical projects.</li>
//           </ul>
//         </FeatureCard>

//         <FeatureCard title="Easy to Maintain">
//           <p className="m-0">Basic JavaScript knowledge.</p>
//           <p>Familiarity with HTML and CSS.</p>
//         </FeatureCard>
//       </div>
//     </main>
//   );
// }

// export default App;

// import InfoPanel from "./components/InfoPanel";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
//         <InfoPanel title="Course Details">
//           <p>Learn React fundamentals.</p>
//           <p>Build practical projects.</p>
//         </InfoPanel>

//         <InfoPanel title="Prerequisites">
//           <p>Basic JavaScript knowledge.</p>
//           <p>Familiarity with HTML and CSS.</p>
//         </InfoPanel>
//       </div>
//     </main>
//   );
// }

// export default App;

// import OrderStatusCard from "./components/OrderStatusCard";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6 sm:p-10">
//       <div className="mx-auto max-w-4xl">
//         <header className="mb-8">
//           <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
//             Order Tracking
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Track the current status of your recent orders.
//           </p>
//         </header>

//         <div className="grid gap-6 sm:grid-cols-2">
//           <OrderStatusCard orderID="1234567890" status="pending" />
//           <OrderStatusCard orderID="1234567891" status="shipped" />
//           <OrderStatusCard orderID="1234567892" status="delivered" />
//         </div>
//       </div>
//     </main>
//   );
// }

// export default App;

// import ProductCard from "./components/ProductCard";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6 sm:p-10">
//       <div className="mx-auto max-w-4xl">
//         <header className="mb-8">
//           <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
//             Featured Products
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Explore our curated collection of workspace accessories.
//           </p>
//         </header>

//         <div className="grid gap-6 sm:grid-cols-2">
//           <ProductCard
//             productName="Wireless Noise-Canceling Headphones"
//             price={199}
//             badge="Best Seller"
//           />

//           <ProductCard
//             productName="Mechanical Ergonomic Keyboard"
//             price={129}
//           />
//         </div>
//       </div>
//     </main>
//   );
// }

// export default App;

// ==========================================
// PREVIOUS TASK: CourseCard Example (Saved)
// ==========================================
// import CourseCard from "./components/CourseCard";
//
// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto grid w-full max-w-2xl gap-5">
//         <CourseCard
//           courseName="JavaScript Fundamentals"
//           totalLessons={10}
//           duration="8 hours"
//         />
//
//         <CourseCard
//           courseName="React Essentials"
//           totalLessons={18}
//           duration="12 hours"
//         />
//       </div>
//     </main>
//   );
// }
//
// export default App;

// import { useReducer } from "react";
// import { taskReducer, initialState } from "./components/TaskWorkflow";

// function App() {
//   const [state, dispatch] = useReducer(taskReducer, initialState);

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
//       <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//         <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
//           Task Status
//         </p>

//         <h1 className="mt-2 text-2xl font-bold capitalize text-slate-900">
//           {state.status}
//         </h1>

//         <p className="mt-2 text-slate-600">{state.message}</p>

//         <div className="mt-6 flex flex-wrap gap-3">
//           <button
//             type="button"
//             onClick={() => dispatch({ type: "START" })}
//             disabled={state.status !== "todo"}
//             className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Start Task
//           </button>

//           <button
//             type="button"
//             onClick={() => dispatch({ type: "COMPLETE" })}
//             disabled={state.status !== "in-progress"}
//             className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Complete Task
//           </button>

//           <button
//             type="button"
//             onClick={() => dispatch({ type: "RESET" })}
//             className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//           >
//             Reset
//           </button>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default App;

// import { useReducer } from "react";

// type OrderStatus = "pending" | "shipped" | "delivered";

// type OrderState = {
//   status: OrderStatus;
//   message: string;
// };

// type OrderAction = { type: "SHIP" } | { type: "DELIVER" } | { type: "RESET" };

// const initialState: OrderState = {
//   status: "pending",
//   message: "Your order is being prepared.",
// };

// function orderReducer(state: OrderState, action: OrderAction): OrderState {
//   switch (action.type) {
//     case "SHIP":
//       if (state.status !== "pending") {
//         return state;
//       }

//       return {
//         status: "shipped",
//         message: "Your order is on the way.",
//       };

//     case "DELIVER":
//       if (state.status !== "shipped") {
//         return state;
//       }

//       return {
//         status: "delivered",
//         message: "Your order has been delivered.",
//       };

//     case "RESET":
//       return initialState;

//     default:
//       return state;
//   }
// }

// function App() {
//   const [state, dispatch] = useReducer(orderReducer, initialState);

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
//       <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//         <p className="text-sm font-medium text-slate-500">ORDER STATUS</p>

//         <h1 className="mt-2 text-2xl font-bold capitalize text-slate-900">
//           {state.status}
//         </h1>

//         <p className="mt-2 text-slate-600">{state.message}</p>

//         <div className="mt-6 flex flex-wrap gap-3">
//           <button
//             type="button"
//             onClick={() => dispatch({ type: "SHIP" })}
//             disabled={state.status !== "pending"}
//             className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Mark Shipped
//           </button>

//           <button
//             type="button"
//             onClick={() => dispatch({ type: "DELIVER" })}
//             disabled={state.status !== "shipped"}
//             className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Mark Delivered
//           </button>

//           <button
//             type="button"
//             onClick={() => dispatch({ type: "RESET" })}
//             className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//           >
//             Reset
//           </button>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default App;

// import FeatureCard from "./components/FeatureCard";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
//         <FeatureCard title="Fast Performance">
//           <p>Optimized components help deliver a responsive user experience.</p>

//           <ul className="list-disc pl-6">
//             <li>Learn React fundamentals.</li>
//             <li>Build practical projects.</li>
//           </ul>
//         </FeatureCard>

//         <FeatureCard title="Easy to Maintain">
//           <p className="m-0">Basic JavaScript knowledge.</p>
//           <p>Familiarity with HTML and CSS.</p>
//         </FeatureCard>
//       </div>
//     </main>
//   );
// }

// export default App;

// import InfoPanel from "./components/InfoPanel";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
//         <InfoPanel title="Course Details">
//           <p>Learn React fundamentals.</p>
//           <p>Build practical projects.</p>
//         </InfoPanel>

//         <InfoPanel title="Prerequisites">
//           <p>Basic JavaScript knowledge.</p>
//           <p>Familiarity with HTML and CSS.</p>
//         </InfoPanel>
//       </div>
//     </main>
//   );
// }

// export default App;

// import OrderStatusCard from "./components/OrderStatusCard";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6 sm:p-10">
//       <div className="mx-auto max-w-4xl">
//         <header className="mb-8">
//           <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
//             Order Tracking
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Track the current status of your recent orders.
//           </p>
//         </header>

//         <div className="grid gap-6 sm:grid-cols-2">
//           <OrderStatusCard orderID="1234567890" status="pending" />
//           <OrderStatusCard orderID="1234567891" status="shipped" />
//           <OrderStatusCard orderID="1234567892" status="delivered" />
//         </div>
//       </div>
//     </main>
//   );
// }

// export default App;

// import ProductCard from "./components/ProductCard";

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6 sm:p-10">
//       <div className="mx-auto max-w-4xl">
//         <header className="mb-8">
//           <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
//             Featured Products
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Explore our curated collection of workspace accessories.
//           </p>
//         </header>

//         <div className="grid gap-6 sm:grid-cols-2">
//           <ProductCard
//             productName="Wireless Noise-Canceling Headphones"
//             price={199}
//             badge="Best Seller"
//           />

//           <ProductCard
//             productName="Mechanical Ergonomic Keyboard"
//             price={129}
//           />
//         </div>
//       </div>
//     </main>
//   );
// }

// export default App;

// ==========================================
// PREVIOUS TASK: CourseCard Example (Saved)
// ==========================================
// import CourseCard from "./components/CourseCard";
//
// function App() {
//   return (
//     <main className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto grid w-full max-w-2xl gap-5">
//         <CourseCard
//           courseName="JavaScript Fundamentals"
//           totalLessons={10}
//           duration="8 hours"
//         />
//
//         <CourseCard
//           courseName="React Essentials"
//           totalLessons={18}
//           duration="12 hours"
//         />
//       </div>
//     </main>
//   );
// }
//
// export default App;

// import { useReducer } from "react";
// import { cartReducer, initialCartState } from "./reducers/cartReducer";

// type Product = {
//   id: string;
//   name: string;
//   price: number;
// };

// const PRODUCTS: Product[] = [
//   { id: "p1", name: "Wireless Mechanical Keyboard", price: 89 },
//   { id: "p2", name: "Ergonomic Gaming Mouse", price: 49 },
//   { id: "p3", name: "Noise-Canceling Desk Mat", price: 29 },
// ];

// function App() {
//   const [state, dispatch] = useReducer(cartReducer, initialCartState);

//   // Derived data: Subtotal (price × quantity)
//   const subtotal = state.items.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0,
//   );

//   const totalItemCount = state.items.reduce(
//     (total, item) => total + item.quantity,
//     0,
//   );

//   return (
//     <main className="min-h-screen bg-slate-100 p-4 sm:p-8 lg:p-12">
//       <div className="mx-auto max-w-6xl">
//         {/* Header */}
//         <header className="mb-8">
//           <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
//             Shopping Cart Demo
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Manage product catalogue and cart state using React useReducer.
//           </p>
//         </header>

//         <div className="grid gap-8 lg:grid-cols-3">
//           {/* 1. Products Catalogue (2 Columns wide on desktop) */}
//           <section className="lg:col-span-2">
//             <div className="mb-4 flex items-center justify-between">
//               <h2 className="text-lg font-bold text-slate-800">
//                 Product Catalogue
//               </h2>
//               <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
//                 {PRODUCTS.length} Available Items
//               </span>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               {PRODUCTS.map((product) => (
//                 <div
//                   key={product.id}
//                   className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
//                 >
//                   <div>
//                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-600">
//                       {product.name.slice(0, 1)}
//                     </div>
//                     <h3 className="mt-3 font-semibold leading-snug text-slate-900">
//                       {product.name}
//                     </h3>
//                     <p className="mt-2 text-xl font-bold text-indigo-600">
//                       ${product.price}
//                     </p>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       dispatch({ type: "ADD_ITEM", payload: product })
//                     }
//                     className="mt-5 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
//                   >
//                     Add to Cart
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </section>

//           {/* 2. Cart Section (1 Column wide on desktop) */}
//           <section className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
//             <div className="flex items-center justify-between border-b border-slate-100 pb-4">
//               <div className="flex items-center gap-2">
//                 <h2 className="text-lg font-bold text-slate-800">Your Cart</h2>
//                 <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
//                   {totalItemCount}
//                 </span>
//               </div>

//               {state.items.length > 0 && (
//                 <button
//                   type="button"
//                   onClick={() => dispatch({ type: "CLEAR_CART" })}
//                   className="text-xs font-medium text-rose-600 hover:text-rose-700 hover:underline"
//                 >
//                   Clear Cart
//                 </button>
//               )}
//             </div>

//             {/* Cart Items List or Empty State */}
//             <div className="my-4 flex-1">
//               {state.items.length === 0 ? (
//                 <div className="flex flex-col items-center justify-center py-12 text-center">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
//                     <svg
//                       className="h-7 w-7"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="1.5"
//                         d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
//                       />
//                     </svg>
//                   </div>
//                   <h3 className="mt-3 text-sm font-semibold text-slate-800">
//                     Your cart is empty
//                   </h3>
//                   <p className="mt-1 max-w-xs text-xs text-slate-500">
//                     Explore the catalogue on the left and click "Add to Cart" to
//                     start adding items.
//                   </p>
//                 </div>
//               ) : (
//                 <div className="divide-y divide-slate-100">
//                   {state.items.map((item) => (
//                     <div
//                       key={item.id}
//                       className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0"
//                     >
//                       <div className="flex items-start justify-between">
//                         <div>
//                           <p className="text-sm font-semibold text-slate-900">
//                             {item.name}
//                           </p>
//                           <p className="text-xs text-slate-500">
//                             ${item.price} each
//                           </p>
//                         </div>

//                         <button
//                           type="button"
//                           onClick={() =>
//                             dispatch({
//                               type: "REMOVE_ITEM",
//                               payload: { id: item.id },
//                             })
//                           }
//                           className="text-xs font-medium text-slate-400 transition hover:text-rose-600"
//                           title="Remove item"
//                         >
//                           Remove
//                         </button>
//                       </div>

//                       {/* Quantity Controller & Item Subtotal */}
//                       <div className="flex items-center justify-between pt-1">
//                         <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50">
//                           <button
//                             type="button"
//                             onClick={() =>
//                               dispatch({
//                                 type: "DECREASE_QUANTITY",
//                                 payload: { id: item.id },
//                               })
//                             }
//                             disabled={item.quantity <= 1}
//                             className="flex h-7 w-7 items-center justify-center rounded-l-lg text-sm font-bold text-slate-600 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-30"
//                             aria-label="Decrease quantity"
//                           >
//                             −
//                           </button>
//                           <span className="w-8 text-center text-xs font-semibold text-slate-800">
//                             {item.quantity}
//                           </span>
//                           <button
//                             type="button"
//                             onClick={() =>
//                               dispatch({
//                                 type: "INCREASE_QUANTITY",
//                                 payload: { id: item.id },
//                               })
//                             }
//                             className="flex h-7 w-7 items-center justify-center rounded-r-lg text-sm font-bold text-slate-600 transition hover:bg-slate-200"
//                             aria-label="Increase quantity"
//                           >
//                             +
//                           </button>
//                         </div>

//                         <p className="text-sm font-bold text-slate-900">
//                           ${item.price * item.quantity}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Subtotal & Checkout Section */}
//             {state.items.length > 0 && (
//               <div className="border-t border-slate-200 pt-4">
//                 <div className="flex items-center justify-between text-base font-bold text-slate-900">
//                   <span>Subtotal</span>
//                   <span>${subtotal}</span>
//                 </div>
//                 <p className="mt-1 text-xs text-slate-400">
//                   Taxes and shipping calculated at checkout.
//                 </p>
//               </div>
//             )}
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default App;

// import { useReducer } from "react";
// import volumeReducer, { initialVolumeState } from "./components/volumeReducer";

// function App() {
//   const [state, dispatch] = useReducer(volumeReducer, initialVolumeState);

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
//       <section className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
//         <p className="text-sm font-medium text-slate-500">Current Volume</p>

//         <h1 className="my-4 text-5xl font-bold text-indigo-600">
//           {state.volume}
//         </h1>

//         <div className="flex justify-center gap-3">
//           <button
//             type="button"
//             onClick={() =>
//               dispatch({
//                 type: "SET_VOLUME",
//                 payload: { value: 30 },
//               })
//             }
//             className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
//           >
//             Set Volume to 30
//           </button>

//           <button
//             type="button"
//             onClick={() =>
//               dispatch({
//                 type: "SET_VOLUME",
//                 payload: { value: 75 },
//               })
//             }
//             className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white"
//           >
//             Set Volume to 75
//           </button>

//           <button
//             type="button"
//             onClick={() => dispatch({ type: "MUTE" })}
//             className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
//           >
//             Mute
//           </button>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default App;

// import { useRef } from "react";

// export default function Playground() {
//   const inputRef = useRef<HTMLInputElement>(null);

//   const handleFocus = () => {
//     inputRef.current?.focus();
//   };

//   return (
//     <div className="mx-auto max-w-xl p-8">
//       <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//         <h2 className="mb-4 text-lg font-bold text-slate-900">
//           useRef Demo: DOM Focus
//         </h2>

//         <div className="flex gap-3">
//           <input
//             ref={inputRef}
//             type="text"
//             placeholder="Type something here..."
//             className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
//           />

//           <button
//             type="button"
//             onClick={handleFocus}
//             className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
//           >
//             Click to Focus
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useRef } from "react";

// export default function Playground() {
//   const inputRef = useRef<HTMLInputElement>(null);

//   const handleFocus = () => {
//     inputRef.current?.focus();
//   };

//   const handleClearFocus = () => {
//     if (inputRef.current) {
//       inputRef.current.value = "";
//       inputRef.current.focus();
//     }
//   };

//   return (
//     <div className="mx-auto max-w-xl p-8">
//       <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//         <h2 className="mb-4 text-lg font-bold text-slate-900">
//           useRef Demo: DOM Focus
//         </h2>

//         <div className="flex gap-3">
//           <input
//             ref={inputRef}
//             type="text"
//             placeholder="Type something here..."
//             className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
//           />

//           <button
//             type="button"
//             onClick={handleFocus}
//             className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
//           >
//             Click to Focus
//           </button>
//           <button
//             type="button"
//             onClick={handleClearFocus}
//             className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
//           >
//             Click to Clear & Focus
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
