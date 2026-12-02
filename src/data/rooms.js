import room01 from '@/assets/images/room01.webp'
import room02 from '@/assets/images/room02.webp'
import room03 from '@/assets/images/room03.webp'
import room04 from '@/assets/images/room04.webp'

export const rooms = [
  {
    id: 1,
    name: '山景雙人房',
    description: '欣賞山林美景・享受寧靜時光',
    price: 2800,
    image: room01,
    maxGuests: 2,
    size: 22,
    bed: '一張雙人床',
  },
  {
    id: 2,
    name: '海景雙人房',
    description: '打開窗就是無敵海景',
    price: 3200,
    image: room02,
    maxGuests: 2,
    size: 24,
    bed: '一張雙人床',
  },
  {
    id: 3,
    name: '家庭四人房',
    description: '寬敞空間・適合家庭出遊',
    price: 4500,
    image: room03,
    maxGuests: 4,
    size: 32,
    bed: '兩張雙人床',
  },
  {
    id: 4,
    name: '豪華套房',
    description: '更大的空間・更頂級的享受',
    price: 6800,
    image: room04,
    maxGuests: 3,
    size: 45,
    bed: '一張特大雙人床',
  },
]
