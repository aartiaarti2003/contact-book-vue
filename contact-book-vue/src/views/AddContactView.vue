<template>
  <div>
    <h2>Add Contact</h2>
    <ContactForm @save="addContact" />
  </div>
</template>

<script>
import ContactForm from "@/components/ContactForm.vue"

export default {
  components: { ContactForm },
  methods: {
    addContact(contact) {
      const contacts = JSON.parse(localStorage.getItem("contacts") || "[]")
      contacts.push(contact)
      localStorage.setItem("contacts", JSON.stringify(contacts))
      this.$router.push("/")
    }
  }
}
</script>
