from PIL import Image
from collections import deque

SRC = 'src/assets/bingung.jpg'
DST = 'src/assets/bingung.png'

im = Image.open(SRC).convert('RGBA')
w, h = im.size
px = im.load()


def is_bg(c):
    r, g, b = c[0], c[1], c[2]
    # near-white / light-gray background
    return r >= 200 and g >= 200 and b >= 200 and (max(r, g, b) - min(r, g, b)) <= 24


visited = bytearray(w * h)
q = deque()


def push(x, y):
    idx = y * w + x
    if not visited[idx] and is_bg(px[x, y]):
        visited[idx] = 1
        q.append((x, y))


# seed from all border pixels
for x in range(w):
    push(x, 0)
    push(x, h - 1)
for y in range(h):
    push(0, y)
    push(w - 1, y)

while q:
    x, y = q.popleft()
    r, g, b, a = px[x, y]
    px[x, y] = (r, g, b, 0)  # make transparent
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= nx < w and 0 <= ny < h:
            idx = ny * w + nx
            if not visited[idx] and is_bg(px[nx, ny]):
                visited[idx] = 1
                q.append((nx, ny))

im.save(DST)
print('saved', DST, im.size)

data = im.tobytes()
n = w * h
transparent = 0
opaque = 0
for i in range(3, len(data), 4):
    if data[i] == 0:
        transparent += 1
    else:
        opaque += 1
print('transparent px', transparent, 'opaque px', opaque, 'ratio', round(transparent / n, 3))
