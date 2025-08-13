<template>
  <form @submit.prevent="saveContact">
    <label>Name:</label>
    <input v-model="form.name" required />

    <label>Phone:</label>
    <input v-model="form.phone" required />

    <button type="submit">Save</button>
  </form>
</template>

<script>
export default {
  props: ["contact"],
  data() {
    return {
      form: this.contact ? { ...this.contact } : { name: "", phone: "" }
    }
  },
  methods: {
    saveContact() {
      this.$emit("save", this.form)
    }
  }
}
</script>
