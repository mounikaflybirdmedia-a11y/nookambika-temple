import urllib.request
import re
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

url = 'https://html.duckduckgo.com/html/?q=Nookambika+Ammavaru+Anakapalli'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
html = urllib.request.urlopen(req, context=ctx).read().decode('utf-8')

import urllib.parse
# Find first image
img_match = re.search(r'img class=\"(?:.*?)\" src=\"([^\"]+)\"', html)
if img_match:
    img_url = img_match.group(1)
    if img_url.startswith('//'): img_url = 'https:' + img_url
    print('Found URL:', img_url)
    
    img_req = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0'})
    img_data = urllib.request.urlopen(img_req, context=ctx).read()
    
    with open('images/hero.jpg', 'wb') as f:
        f.write(img_data)
    print('Hero image downloaded successfully!')
else:
    print('No image found')
