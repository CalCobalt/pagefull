---
icon: fas fa-info-circle
order: 4
---

{% capture about_avatar_url %}{% include media-url.html src=site.avatar absolute=true %}{% endcapture %}

<div class="about-profile">
  <div class="about-avatar"><img src="{{ about_avatar_url | strip | escape }}" alt="CalCobalt 的头像" width="96" height="96"></div>
  <div class="about-intro">
    <p class="about-lead">这里是 CalCobalt。</p>
    <p>{{ site.journal_intro }}</p>
    <div class="about-links">
      <a class="md3-button md3-button-filled" href="https://space.bilibili.com/3461564757707456">在哔哩哔哩关注我</a>
      <a class="md3-button md3-button-outlined" href="{{ "/archives/" | relative_url }}">浏览文章归档</a>
    </div>
  </div>
</div>

## 从这两篇开始

{% assign featured_titles = "osu! 档案|名人名言" | split: "|" %}
<ul>
  {% for featured_title in featured_titles %}
    {% assign featured_post = site.posts | where: "title", featured_title | first %}
    {% if featured_post %}
      <li><a href="{{ featured_post.url | relative_url }}">{{ featured_post.title | escape }}</a></li>
    {% endif %}
  {% endfor %}
</ul>

## 收藏的梗

>叮咚鸡叮咚鸡<br>
>大狗大狗叫叫叫<br>
>带兴奋兴奋剂<br>
>一段一段带一段

>好笑吗？我只看到液晶层、背光模组、偏光片，液晶层中的液晶分子在电场作用下改变排列方式，从而控制光线的通过与否来显示图像。背光模组负责提供光源，因为液晶本身不发光。偏光片则用于过滤光线，使光线能够按照特定的方向通过，以提高显示效果。角膜、晶状体、视网膜，角膜表层通过泪膜折射入射光线，晶状体通过睫状肌调节曲率实现变焦。视网膜上的视杆细胞和视锥细胞将光子能量转化为电化学信号，经由双极细胞整合后通过视神经传入外侧膝状体，最终在视皮层V1区完成初级视觉特征提取。虹膜括约肌还在实时调节瞳孔直径以控制进光量。

>你说的对，但是《原神》是由米哈游自主研发的一款全新开放世界冒险游戏。游戏发生在一个被称作「提瓦特」的幻想世界，在这里，被神选中的人将被授予「神之眼」，导引元素之力。你将扮演一位名为「旅行者」的神秘角色在自由的旅行中邂逅性格各异、能力独特的同伴们，和他们一起击败强敌，找回失散的亲人——同时，逐步发掘「原神」的真相。

[站点组件预览]({{ "/md3-showcase/" | relative_url }})
