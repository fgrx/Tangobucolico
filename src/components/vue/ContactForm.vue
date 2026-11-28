<script>
import Alert from "./Alert.vue";

export default {
  transition: {
    name: "slide",
    mode: "out-in",
  },
  components: {
    Alert,
  },
  props: {
    hasCloseButton: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      color: "rose-600",
      cssFormLayout: `block w-full py-2 px-3 mt-1 text-gray-800 bg-background border border-gray-300 rounded focus:ring-2 focus:ring-menuDark focus:border-menuDark`,

      isSent: false,
      name: "",
      email: "",
      message: "",
      error: false,
    };
  },
  computed: {
    isFormCompleted() {
      if (
        this.name.length > 3 &&
        this.message.length > 5 &&
        this.isValidEmail(this.email)
      )
        return true;
      return false;
    },
  },
  methods: {
    async sendMessage() {
      if (this.isFormCompleted) {
        const formData = {
          "form-name": "contact",
          name: this.name,
          email: this.email,
          message: this.message,
        };

        try {
          const res = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString(),
          });

          if (!res.ok) throw new Error(`Envoi impossible (${res.status})`);
          this.error = false;
          this.isSent = true;
        } catch (error) {
          console.error(error);
          this.error = "Votre message n'a pas pu être envoyé. Réessayez dans quelques instants ou contactez-nous sur Instagram.";
        }
      } else {
          this.error = "Veuillez renseigner votre nom, une adresse email valide et votre message.";
      }
    },
    closeAction() {
      this.$emit("close-form");
    },
    isValidEmail(email) {
      const re =
        /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(email);
    },
  },
};
</script>

<template>
  <div class="mt-5">
    <transition name="slide">
      <div>
        <Alert v-if="isSent" type="success" title="Message envoyé"
          >Merci pour votre message, nous nous efforcerons de vous répondre le
          plus rapidement possible.</Alert
        >

          <Alert v-if="error" type="error" title="Message non envoyé">{{
          error
        }}</Alert>
      </div>
    </transition>

    <transition name="slide">
      <div>
          <form
            v-if="!isSent"
            class="text-left"
            name="contact"
            method="POST"
            netlify
            @submit.prevent="sendMessage"
        >
          <p class="mt-5">
            <label class="block font-semibold"
              >Votre nom :
              <input
                v-model="name"
                type="text"
                name="name"
                :class="`${cssFormLayout}`"
                required
            /></label>
          </p>
          <p class="mt-5">
            <label class="block font-semibold"
              >Votre adresse email :
              <input
                v-model="email"
                type="email"
                name="email"
                :class="`${cssFormLayout}`"
                required
            /></label>
          </p>
          <p class="mt-5">
            <label class="block font-semibold"
              >Votre message :
              <textarea
                v-model="message"
                rows="4"
                name="message"
                :class="`${cssFormLayout}`"
                required
              ></textarea>
            </label>
          </p>
          <div class="flex">
            <button type="submit" class="send-button" :disabled="!isFormCompleted">Envoyer le message</button>
          </div>
        </form>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.send-button { background: #283e2b; color: white; padding: .85rem 1.5rem; font-weight: 700; cursor: pointer; transition: background .2s ease-out; }
.send-button:hover:not(:disabled) { background: #405a36; }
.send-button:disabled { background: #b5c5a8; color: #273a27; cursor: not-allowed; }
</style>
