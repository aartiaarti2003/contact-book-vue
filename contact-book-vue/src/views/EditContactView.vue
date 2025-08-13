<template>
  <div>
    <h2>Edit Contact</h2>
    <ContactForm :contact="contact" @save="updateContact" />
  </div>
</template>

<script>
import ContactForm from "@/components/ContactForm.vue"

export default {
  components: { ContactForm },
  data() {
    return {
      contact: {}
    }
  },
  created() {
    const contacts = JSON.parse(localStorage.getItem("contacts") || "[]")
    this.contact = contacts[this.$route.params.id] || {}
  },
  methods: {
    updateContact(updated) {
      const contacts = JSON.parse(localStorage.getItem("contacts") || "[]")
      contacts[this.$route.params.id] = updated
      localStorage.setItem("contacts", JSON.stringify(contacts))
      this.$router.push("/")
    }
  }
}
</script>
