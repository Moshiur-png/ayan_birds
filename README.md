# 🐦 Ayan Bird House

চাঁপাইনবাবগঞ্জের পাখির দোকানের বাংলা ওয়েবসাইট। পাখি ও পাখির খাবার দেখে এক ট্যাপে WhatsApp-এ অর্ডার করা যায়।

*A Bangla, mobile-first shop website for pet birds and bird food, with one-tap WhatsApp ordering.*

![ল্যাপটপ ভিউ](docs/laptop.jpg)

<img src="docs/phone.jpg" alt="ফোন ভিউ" width="300">

## যা যা আছে

- ফোন, ট্যাবলেট আর ল্যাপটপে মানানসই ডিজাইন
- ১৪ ধরনের পাখি ও বাচ্চা, বাংলায় দামসহ
- ক্যাটাগরি অনুযায়ী ফিল্টার (ককাটেল, বাচ্চা, লাভবার্ড, ফরপাস, বাজরিগার)
- পাখির খাবার ও এক্সেসরিজের তালিকা
- প্রতিটি পণ্যে আগে থেকে লেখা মেসেজসহ WhatsApp অর্ডার বোতাম

## প্রযুক্তি

| অংশ | যা দিয়ে তৈরি |
|---|---|
| ফ্রন্টএন্ড | HTML, CSS, JavaScript (কোনো ফ্রেমওয়ার্ক নেই) |
| ব্যাকএন্ড | Node.js, `GET /api/products` |
| ডেটা | `data/products.json` |
| হোস্টিং | Vercel-এর উপযোগী (`public/` আর `api/`) |

কোনো বাড়তি প্যাকেজ লাগে না। Node.js 18 বা তার পরের ভার্সন হলেই চলে।

## নিজের কম্পিউটারে চালানো

```bash
git clone https://github.com/moshiuddigno/ayan_birds.git
cd ayan_birds
npm start
```

তারপর ব্রাউজারে `http://localhost:3000` খুলুন।

স্বয়ংক্রিয় পরীক্ষা চালাতে:

```bash
npm test
```

## ফোল্ডার গঠন

```text
├── api/products.js       GET /api/products
├── data/products.json    পাখি ও খাবারের তালিকা, দাম, WhatsApp নম্বর
├── lib/catalog.js        বাংলা সংখ্যায় দাম ও অর্ডার মেসেজ তৈরি
├── public/               পেজ, CSS, JavaScript, ছবি
├── test/                 স্বয়ংক্রিয় পরীক্ষা
└── local-server.js       লোকাল সার্ভার
```

## দাম বা ছবি বদলানো

`data/products.json`-এ প্রতিটি পণ্য এক লাইনে আছে।

- **দাম:** `price`-এর সংখ্যা ইংরেজিতে লিখুন, সাইটে বাংলায় দেখাবে।
- **ছবি:** ছবিটা `public/images/birds/`-এ রেখে `"image"`-এ পথ লিখুন, যেমন `"images/birds/my-bird.webp"`।
- **WhatsApp নম্বর:** `products.json`-এর সাথে `public/index.html`-এর লিংকগুলোও বদলাতে হবে।

বদলের পর কমিট করে পুশ করুন। লোকাল সার্ভার চালু থাকলে বন্ধ করে আবার চালান।

## ছবি সম্পর্কে

পাখির কার্ডের ছবিগুলো **নমুনা ছবি**, বিক্রির আসল পাখির নয়। উৎস ও লাইসেন্স আছে [`public/credits.html`](public/credits.html)-এ।

**বাকি কাজ:** পাইড ককাটেল বাচ্চা, ফরপাস ফ্যালো আর রেইনবো বাজরিগারের ছবির ব্যবহারের অনুমতি নেওয়া নেই। এগুলো দোকানের নিজস্ব ছবি দিয়ে বদলাতে হবে। এই রিপোজিটরির ছবিগুলো পুনরায় ব্যবহারের জন্য উন্মুক্ত নয়।

## যোগাযোগ

**Ayan Bird House**, স্টেশন রোড, চাঁপাইনবাবগঞ্জ রেলওয়ে স্টেশনের কাছে, চাঁপাইনবাবগঞ্জ সদর
WhatsApp: [01307034510](https://wa.me/8801307034510) · [Facebook](https://www.facebook.com/share/1FVz642PN6/)
