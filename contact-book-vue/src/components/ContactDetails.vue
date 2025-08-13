<template>
  <div>
    <h2>Contact Details</h2>
    <p><strong>Name:</strong> {{ contact.name }}</p>
    <p><strong>Phone:</strong> {{ contact.phone }}</p>
  </div>
</template>

<script>
export default {
  props: ["contact"]
}
</script>
