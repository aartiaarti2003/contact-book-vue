<template>
  <div>
    <ContactDetails :contact="contact" />
  </div>
</template>

<script>
import ContactDetails from "@/components/ContactDetails.vue"

export default {
  components: { ContactDetails },
  data() {
    return {
      contact: {}
    }
  },
  created() {
    const contacts = JSON.parse(localStorage.getItem("contacts") || "[]")
    this.contact = contacts[this.$route.params.id] || {}
  }
}
</script>
