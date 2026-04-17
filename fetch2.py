import urllib.request
import json

req = urllib.request.Request(
    'https://en.wikipedia.org/w/api.php?action=query&titles=File:Sri_Nookambika_Ammavaru.JPG&prop=imageinfo&iiprop=url&format=json',
    headers={'User-Agent': 'Mozilla/5.0'}
)
try:
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode())
        print(data)
        pages = data['query']['pages']
        for k, v in pages.items():
            if 'imageinfo' in v:
                img_url = v['imageinfo'][0]['url']
                print('Found URL:', img_url)
                img_req = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0'})
                img_data = urllib.request.urlopen(img_req).read()
                with open('images/hero.jpg', 'wb') as f:
                    f.write(img_data)
                print('Downloaded Wikipedia Ammavaru image!')
except Exception as e:
    print('Error:', e)
