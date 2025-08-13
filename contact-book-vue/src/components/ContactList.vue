<template>
  <div>
    <h2>Contact List</h2>
    <ul>
      <li v-for="(contact, index) in contacts" :key="index">
        {{ contact.name }} - {{ contact.phone }}
        <router-link :to="'/contact/' + index">Details</router-link> |
        <router-link :to="'/edit/' + index">Edit</router-link>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: ["contacts"]
}
</script>
