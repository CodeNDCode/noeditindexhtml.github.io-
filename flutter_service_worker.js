'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "1764e1dd0fcf8bd188ded0c5fc7e5f79",
"assets/AssetManifest.bin.json": "0282727338da0ec76e9fd2b27d4543a5",
"assets/AssetManifest.json": "f14f54fe74e9414be127acc45e5c6194",
"assets/assets/data/promotion.json": "96fd6f3092b6f38afa2a7be17f3027ed",
"assets/assets/fonts/Battambang-Bold.ttf": "f72d3da04f9150f4a3d792ad06fb01bb",
"assets/assets/fonts/Battambang-Regular.ttf": "6a5b831b3323bee3a53761c64b6af0ba",
"assets/assets/icons/Apple.png": "ecb56686ae1bc9aa02d4c2a689524f7c",
"assets/assets/icons/CN.png": "19fa5b6c2bf2412c36f5ac26fbbd53d5",
"assets/assets/icons/Email.png": "34e3d75abb15f344fa16f0f9d9aa8a78",
"assets/assets/icons/Facebook.png": "723002d202947fc782024ea1d78b6eea",
"assets/assets/icons/fluent_phone-32-regular.png": "0b26974cc3525a4e5a603b31161e7429",
"assets/assets/icons/Food%2520%25231.png": "04415782c8b0f4f8caffb733d81e741a",
"assets/assets/icons/Food%2520%25232.png": "d225b02ea2afcf727f45bfa4d2322c9e",
"assets/assets/icons/Food%2520%25233.png": "c2d46e259b0715a8b21f69c6c2ecb50c",
"assets/assets/icons/Food%2520%25234.png": "cfc1208b8c4a34be1c3610b142e94657",
"assets/assets/icons/Food%2520Logo.png": "5677bcbc32c6b21c62fb05fa735bd927",
"assets/assets/icons/GB.png": "dc3edee4b1464e5fff0cadc93077b0d5",
"assets/assets/icons/Google.png": "634fbf1d5edbd3e0169313506c24fbd9",
"assets/assets/icons/Group%25207.png": "f60b2c4ca321609c531de1742a2b235c",
"assets/assets/icons/Group.png": "ee98c5f7aea803c4c3be0f66ccfafe38",
"assets/assets/icons/Hand.png": "8fa1b18cb964273e93702bb1fdbff78e",
"assets/assets/icons/KH.png": "7f035d90e83228c4e59fb04749a2b020",
"assets/assets/icons/KR.png": "cbd8259177685560e89f40faf1ec295f",
"assets/assets/icons/logo_burger.png": "7c9907c424928d8b9af165bd34b17183",
"assets/assets/icons/logo_coffee.png": "c5c62eb09019e18bce1ec3882fcad308",
"assets/assets/icons/logo_donut.png": "240d182e1fc4df525e29d7ef7529ee8d",
"assets/assets/icons/logo_friedchicken.png": "61854c5b89bc0feb7ffca2b0cff91d21",
"assets/assets/icons/logo_milktea.png": "2ffe47bb9cebf687006fb2d261771904",
"assets/assets/icons/logo_more.png": "f79b3c4bb8df566675577415c5aeac33",
"assets/assets/icons/logo_ramen.png": "7189521345d3584d4d020360ed3dde20",
"assets/assets/icons/logo_streetfood.png": "e4f1bc7000267272605eb027d94d1e95",
"assets/assets/icons/PH.png": "7b6f188ef9fcc59a7eb31279d90c5189",
"assets/assets/icons/Vector.png": "eb10445dd8083949888c23b5e97e398b",
"assets/assets/icons/Vector.svg": "370148006a27359203d568d1ce480732",
"assets/assets/images/amazon_cafe.jpg": "d676486b0d138846ae7d6502fc507ad3",
"assets/assets/images/Brown_coffee.jpg": "1cfaf1b655671e53f9d3a196a6ee9b2f",
"assets/assets/images/cafe-Koi.jpg": "3ad9ecc54f5b584afe9b01d3076e2742",
"assets/assets/images/Carls_junior.jpg": "c90d7f8c039eb82752541e5e767c41ea",
"assets/assets/images/Coffee%2520Latte.png": "7c4f5794cb231e4e0f524caa968cae87",
"assets/assets/images/dairy_queen.png": "57266835737757809115b0a939aeec1d",
"assets/assets/images/Dominos.jpg": "4c955b342b813407e6838c109aee12b0",
"assets/assets/images/Donut.png": "29bc98b322d05028cbb7a0a6fcb74297",
"assets/assets/images/Frame%252085-1.png": "55afd04da539037178c7107b12a0ca4f",
"assets/assets/images/Frame%252085-2.png": "45cf623c33a7f733bea0fc247b857e91",
"assets/assets/images/Frame%252085-3.png": "9a23e3b4250494dd7b8bf62fd14fb819",
"assets/assets/images/Frame%252085.png": "bf47177476f99866f87b34832addc981",
"assets/assets/images/Korean_house.jpg": "a344eb857cd0aec729194505586b88b7",
"assets/assets/images/Logo%2520App.png": "0ec442a2741421d1a0786e9b00cecbac",
"assets/assets/images/marugame-udon.jpg": "64dd1b4242ecaaefe2b361ff18fd305c",
"assets/assets/images/Noodle_House.jpg": "7ba63f31079ea06cbcccc404c9991c33",
"assets/assets/images/Pizza.png": "6f2cbd428c5f0f296e3b0f9356ccd09b",
"assets/assets/images/Popeys.png": "0b34c3846e7826866c02787cfe97580e",
"assets/assets/images/Rectangle%252017.png": "bc06b5bdfc93d5774bee181db10b8cbc",
"assets/assets/images/Rectangle%252018.png": "cec480c70abe62d79ec61d675f82cf87",
"assets/assets/images/Rectangle%252019.png": "e680bfcfa565d893cbf9e31bacad465a",
"assets/assets/images/Rectangle%252020.png": "bb5aa195957191bd83532e731a3fc034",
"assets/assets/images/tube_coffee_cover.jpg": "c512f8d073b63ce60e318adfea83a1de",
"assets/FontManifest.json": "9bdd886769daeb9f6dab2ef5728ffb53",
"assets/fonts/MaterialIcons-Regular.otf": "368ee5e6e053bef0de64ba98634a3f74",
"assets/NOTICES": "f7199bb416c460c22a83fd4a19c0654d",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "1fcba7a59e49001aa1b4409a25d425b0",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "95f109269273a045eea68ed6f3211064",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "a6979a523e97ae718a97dc56a720b8f5",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "b6315b5473c56e6db714e63d4bb92d25",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "fddbc6a25e451fbd850bac3153bf9dc7",
"/": "fddbc6a25e451fbd850bac3153bf9dc7",
"main.dart.js": "964bcca0b61c4d1b0acc36efca2cff82",
"manifest.json": "d8db4ba3a41d45d3a49f93c4fd3df3bb",
"version.json": "24e03fbb0bd6b77b304627b58215f0a8"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
