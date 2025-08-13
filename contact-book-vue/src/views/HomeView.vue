<template>
  <ContactList :contacts="contacts" />
</template>

<script>
import ContactList from "@/components/ContactList.vue"

export default {
  components: { ContactList },
  data() {
    return {
      contacts: JSON.parse(localStorage.getItem("contacts") || "[]")
    }
  }
}
</script>
