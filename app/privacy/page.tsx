import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy policy · Drop Update" };

export default function Page() {
  return (
    <Legal
      title="Privacy policy"
      intro="Drop Update helps people in Nigeria share where parties, festivals and free food are. This page says what we keep about you, who can see it, and how to remove it."
    >
      <section>
        <h2>Who runs this</h2>
        <p>Drop Update is built and run by Danbury. You can reach us through <a href="https://natedanbury.com">natedanbury.com</a>. We follow the Nigeria Data Protection Act 2023.</p>
      </section>

      <section>
        <h2>What we keep</h2>
        <ul>
          <li><b>Your sign-in.</b> Your email address, from Google or from the email link you used. We use it only to let you in. It is never shown to other people.</li>
          <li><b>Your name.</b> The name you choose. It is shown next to what you post and when you ask for food.</li>
          <li><b>What you post.</b> Events, food posts, the places you type in, notes, photos, and your votes, &ldquo;I dey go&rdquo; taps and reports.</li>
          <li><b>Requests, replies and chat.</b> Messages you send when you ask for food, the pickup spot that goes with an approved request, and the short chat that opens between you and the one person approved. Only you two can read that chat. Either of you can report it.</li>
          <li><b>Notifications.</b> The short messages that appear under the bell.</li>
          <li><b>Technical logs.</b> Our hosting service records things like your IP address and browser type for a short time, to keep the service running and safe.</li>
        </ul>
        <p>We do not ask for your phone number or exact location. Photos are shrunk on your phone before they upload, which also removes the location data hidden inside many photos.</p>
      </section>

      <section>
        <h2>Who can see what</h2>
        <ul>
          <li><b>Anyone, without signing in,</b> sees the title, type, state, area, date and tags of an event or food post.</li>
          <li><b>People who are signed in</b> also see the exact place, notes, photos and the name of who posted.</li>
          <li><b>Pickup spots</b> for food are private. Only the person who posted and the one person they approve can see them.</li>
          <li><b>The people running Drop Update</b> can see posts, requests and the messages in them, and can read a chat if it has been reported, so we can deal with reports and keep people safe. Whoever looks after the database can technically see everything stored in it, including pickup spots. We do not look at them unless there is a safety or legal reason.</li>
        </ul>
      </section>

      <section>
        <h2>Why we use it</h2>
        <p>To run the app: show what is happening, connect people who share food, send you notifications, and remove posts that break the rules or get reported. We do not sell your data and we do not show adverts.</p>
      </section>

      <section>
        <h2>Who else handles it</h2>
        <ul>
          <li><b>Supabase</b> stores the database, the photos and the sign-in accounts.</li>
          <li><b>Google</b> handles sign-in if you choose &ldquo;Continue with Google&rdquo;.</li>
          <li><b>Our hosting service</b> delivers the site.</li>
        </ul>
        <p>These services may process data outside Nigeria. We pick providers that protect data and we only share what they need to do the job.</p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <ul>
          <li>Events and their photos are deleted 30 days after the event ends.</li>
          <li>Food posts, their requests and their chats are deleted one day after they finish. A chat closes two hours after the food post ends.</li>
          <li>Notifications are deleted after 14 days.</li>
          <li>Your account and everything you made stay until you delete your account.</li>
          <li>Hosting logs are kept for a short time by the hosting service.</li>
        </ul>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>Under the Nigeria Data Protection Act 2023 you can ask to see your data, correct it, delete it, object to how we use it, and take your consent back.</p>
        <ul>
          <li><b>Delete everything:</b> open your account in the app and tap &ldquo;Delete my account&rdquo;. It removes your name, posts, photos, requests, chat messages and notifications straight away.</li>
          <li><b>Change your name:</b> open your account and tap &ldquo;Change name&rdquo;.</li>
          <li><b>Anything else:</b> contact us through <a href="https://natedanbury.com">natedanbury.com</a>.</li>
        </ul>
        <p>If you are not happy with how we handle your data, you can complain to the Nigeria Data Protection Commission.</p>
      </section>

      <section>
        <h2>Age</h2>
        <p>Drop Update is for people aged 18 and over. By signing in you confirm that you are. If we learn that someone under 18 has an account, we delete it.</p>
      </section>

      <section>
        <h2>Meeting people in person</h2>
        <p>Food sharing connects strangers. We do not check who anyone is. Meet in a public place, tell a friend where you are going, and leave if something feels wrong. Use the Report button on anything that looks unsafe.</p>
      </section>

      <section>
        <h2>Security</h2>
        <p>Data is sent over an encrypted connection. The database is not open to the public, and only our server can read or change it. No system is perfectly safe, so please do not put anything private in a note or photo.</p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>If we change this page in a way that matters, we update the date at the top of this page.</p>
      </section>
    </Legal>
  );
}
