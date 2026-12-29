# 让支撑脚和路面一起走

[看动作](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=zh) · [绘制代码](../scenes/runner.js) · [动作测试](../tests/recipes.test.cjs) · [English](#english)

把播放速度调到 ¼×，选一条刚好到鞋底的短线。脚跟刚碰到地面时开始看，等脚掌压平，再等后跟抬起来。支撑点要跟那条线一起向画面左边走。双脚腾空时，脚可以越过它。

### 先把相机拿掉

用 `q` 表示单脚的周期进度，范围是 0 到 1。本例的步幅为 354，前脚落地时的水平基准为 41，接地持续到 0.305。下面的长度都是这套骨架自己的单位。

```js
const bodyX = 354 * q;
const shoeX = 41 - 354 * q;
const screenX = (bodyX + shoeX) * scale - cameraX;
```

前两项相加，接地点在世界里的基准一直是 41。路标也减去相同的 `cameraX`。如果让人跟着镜头走、路面却按另一种速度平移，脚仍然会滑。

### 鞋有厚度

上面的式子先把鞋当成水平线。实际绘制时，鞋底低于踝关节 7 个单位。后跟离踝点水平距离是 −7，前掌是 20。落地先绕后跟转，蹬离绕前掌转。给定当前的支点 `pivot` 和旋转角 `a`，从支点反推踝关节。

```js
const ankleX = shoeX + pivot * (1 - Math.cos(a)) + 7 * Math.sin(a);
const ankleY = -pivot * Math.sin(a) - 7 * Math.cos(a);
```

脚掌压平时角度为零，换支点不会跳位。离地以后，程序用一串三次插值曲线来收腿、前摆、落地。另一条腿错开半个周期。

### 怎么验证

运行 `npm test`。动作测试采样 10,000 个时点，检查支撑期水平漂移、穿地、腿长上限、双脚腾空时间和分段接点。把锁定拉到 0 会人为减少支撑期的反向位移，便于做同条件对照。这些数字适用于这套示例骨架。

## English

[Play at full lock](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=en&v=100) and follow a single road stripe at ¼× speed. A shoe on the ground should travel with the stripe. A shoe in flight can pass it.

For one stance phase, the body moves forward by `354 * q`. The foot's neutral x-position relative to the body is `41 - 354 * q`. Add them before applying the same scale and camera translation as the road. The first code block above shows this cancellation.

A shoe rolls as well. The sole sits seven units below the ankle. The heel pivot is −7 and the toe pivot is 20. The second code block solves for the ankle by undoing that rotation about the contact point. Switching pivots when the sole is flat keeps the ankle continuous. After phase 0.305, cubic interpolation carries the foot through recovery. Offset the second leg by half a cycle.

The test suite samples 10,000 positions. It checks contact drift, ground penetration, leg reach, flight and transitions. Setting the lock to zero deliberately reduces the backward motion of the foot. These constants describe this particular drawing.
