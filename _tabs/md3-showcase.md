---
layout: page
title: Material Design 3 组件预览
permalink: /md3-showcase/
order: 99
nav: false
---

本站的水蓝色主题组件预览。可用右上角的主题开关对照浅色与深色效果。

## 色板

{% assign color_roles = "primary,secondary,tertiary" | split: "," %}
<ul class="md3-grid md3-grid-3 md3-swatches" role="list">
  {% for role in color_roles %}
  <li class="md3-swatch">
    <span class="md3-swatch-sample md3-swatch-sample--{{ role }}" aria-hidden="true"></span>
    <span class="md3-swatch-label">{{ role | capitalize }}</span>
    <code>--md3-{{ role }}</code>
  </li>
  {% endfor %}
</ul>

## 按钮

<div class="md3-flex md3-flex-wrap">
  <button class="md3-button md3-button-filled" type="button">填充按钮</button>
  <button class="md3-button md3-button-outlined" type="button">描边按钮</button>
  <button class="md3-button md3-button-text" type="button">文字按钮</button>
  <button class="md3-button md3-button-tonal" type="button">色调按钮</button>
</div>

## 卡片

<div class="md3-grid md3-grid-2">
  <section class="md3-card md3-card-elevated">
    <h3 class="md3-card-header">浮层卡片</h3>
    <div class="md3-card-content">用轻微阴影突出内容。</div>
  </section>
  <section class="md3-card md3-card-outlined">
    <h3 class="md3-card-header">描边卡片</h3>
    <div class="md3-card-content">用描边区分卡片与背景。</div>
  </section>
</div>

## 输入框

<div class="md3-grid md3-grid-2">
  <div class="md3-text-field">
    <label for="md3-field-filled">填充输入框</label>
    <input id="md3-field-filled" type="text" placeholder="输入文字">
  </div>
  <div class="md3-text-field md3-text-field-outlined">
    <label for="md3-field-outlined">描边输入框</label>
    <input id="md3-field-outlined" type="text" placeholder="输入文字">
  </div>
</div>

## 标签与徽章

<div class="md3-flex md3-flex-wrap">
  <span class="md3-chip">默认标签</span>
  <span class="md3-chip md3-chip-filled">色调标签</span>
  <span class="md3-chip md3-chip-selected">已选标签</span>
</div>

<p class="md3-flex md3-flex-between">未读通知示例 <span class="md3-badge" aria-label="5 条未读通知">5</span></p>

## 列表

<ul class="md3-list">
  <li class="md3-list-item">
    <span class="md3-list-item-icon fas fa-book-open" aria-hidden="true"></span>
    <div class="md3-list-item-content">
      <div class="md3-list-item-headline">列表主标题</div>
      <div class="md3-list-item-supporting-text">用于补充说明的第二行文字。</div>
    </div>
  </li>
</ul>

## 文字层级

<div class="md3-card">
  <div class="md3-headline-medium">章节标题</div>
  <div class="md3-title-medium">组件标题</div>
  <div class="md3-body-medium">用于博客正文和组件说明的常规字体。</div>
</div>
