<template lang="">
    <!-- Menu -->
<aside id="layout-menu" class="layout-menu menu-vertical menu">
  <div class="app-brand demo ">
    <a href="index.html" class="app-brand-link">
      <span class="app-brand-logo demo">
<span class="text-primary">
</span>
</span>
      <span class="app-brand-text demo menu-text fw-bold ms-2">Sneat</span>
    </a>
    <a href="javascript:void(0);" class="layout-menu-toggle menu-link text-large ms-auto">
      <i class="icon-base bx bx-chevron-left"></i>
    </a>
  </div>
  <div class="menu-inner-shadow"></div>
    <ul class="menu-inner py-1">
      <!-- Dashboards -->
      <!-- {{ $route }} -->
      <li class="menu-item" :class="$route.path=='/store'?'active':''">
        <router-link to="/store" class="menu-link">
          <i class='menu-icon bx  bx-store-alt'  ></i> 
          <div data-i18n="Dashboards">ສະຕອກ</div>
        </router-link>
      </li>

      <li class="menu-item" :class="$route.path=='/pos'?'active':''">
        <router-link to="/pos" class="menu-link">
          <i class='menu-icon bx  bx-cart-plus'  ></i> 
          <div data-i18n="Dashboards">ຍອດຂາຍ</div>
        </router-link>
      </li>

      <li class="menu-item" :class="$route.path=='/transection'?'active':''">
        <router-link to="/transection" class="menu-link">
          <i class='menu-icon bx  bx-file-detail'  ></i>
          <div data-i18n="Dashboards">ການເຄືີອນໄຫວ</div>
        </router-link>
      </li>

      <li class="menu-item" :class="$route.path=='/report'?'active':''">
        <router-link to="/report" class="menu-link">  
          <i class='menu-icon bx  bx-report'  ></i>  
          <div data-i18n="Dashboards">ລາຍງານ</div>
        </router-link>
      </li>
    </ul>
</aside>
</template>
<script>
export default {
    
}
</script>
<style lang="">
    
</style>