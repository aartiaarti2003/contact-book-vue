<template>
  <div>
    <h1>📒 Contact Book</h1>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/add">Add Contact</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style>
nav {
  margin-bottom: 20px;
}
nav a {
  margin: 0 10px;
  text-decoration: none;
}
</style>
