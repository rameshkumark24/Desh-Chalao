# Desh Chalao: the developer's own steps

What only you can do for [Phases 1 and 2](BUILD-PLAN.md), with each command and each text to paste. Do them in any order. Say "phase 1" or "phase 2" and what you finished, and I check it and record it.

**Never paste a password, a code or the key itself into a chat or into this repo.** The repo is public.

---

## Phase 1: accounts, key and locks

### 1. The Play account's age (5 minutes)

Find the day your Play Console account was created. The receipt for the one-time registration fee, in the Gmail you signed up with, has the date. Type `play.google.com/console` yourself, sign in, and finish any identity or phone check it asks for.

**Tell me:** only whether it is before or after 13 November 2023. Before means Google asks for no 14-day test.

### 2. The app's entry (5 minutes)

In Play Console: **Create app**. Name "Desh Chalao", language English (India), **Game**, **Free**. Upload nothing. Then look under **Users and permissions**: only your own account should be there.

**Keep:** a screenshot, with your address and account numbers covered.

### 3. The upload key (10 minutes)

In **PowerShell**, not inside the repo folder:

```powershell
New-Item -ItemType Directory "$env:USERPROFILE\desh-chalao-key"
& "C:\Program Files\Java\jdk-17\bin\keytool.exe" -genkeypair -storetype PKCS12 -keystore "$env:USERPROFILE\desh-chalao-key\upload.p12" -alias upload -keyalg RSA -keysize 4096 -validity 10000 -dname "CN=Desh Chalao"
```

It asks for a new password twice. Nothing shows while you type. Write the password on paper or in your password manager.

Copy `upload.p12` to two other places, such as a USB stick and your own private cloud folder. Then run this once for each copy, with that copy's path:

```powershell
& "C:\Program Files\Java\jdk-17\bin\keytool.exe" -list -v -keystore "E:\upload.p12" | Select-String "SHA256:"
```

**Tell me:** that both copies show the same line.

### 4. Two-step sign-in (10 minutes)

Switch it on for the Google account that owns Play Console and for GitHub. Print the backup codes of both.

### 5. The game's own Gmail (20 minutes)

Make a new Gmail for the game. Don't add it to Play Console, and turn on its notifications on your phone. In Gmail on a computer, **Settings → See all settings**:

- **Filters → Create a new filter.** In **To**, put the game's address. Then tick **Never send it to Spam**.
- **Filters → Create a new filter.** In **Has the words**, paste the line below. Then tick **Apply the label** and make one called `Threats`.

  ```
  {kill murder "find you" "where you live" "burn" "teach you a lesson" मारेंगे जान धमकी "देख लेंगे" "घर जानते"}
  ```

  It only sorts. Read both piles, because words like these also turn up in harmless mail.
- **General → Vacation responder on.** No end date. Subject and text:

  ```
  We have your message · आपका संदेश मिल गया

  Thank you for writing to Desh Chalao. This is an automatic reply: your message has arrived.
  A person will read it. If it is a complaint, we will resolve it within one month.
  We delete your mail 90 days after that.

  Desh Chalao को लिखने के लिए धन्यवाद। यह अपने-आप भेजा गया जवाब है: आपका संदेश मिल गया है।
  इसे एक व्यक्ति पढ़ेगा। अगर यह शिकायत है, तो एक महीने के भीतर इसका हल किया जाएगा।
  उसके 90 दिन बाद आपका ईमेल मिटा दिया जाएगा।
  ```

  The Hindi is a draft until the Hindi reviewer has read it. Until then, paste only the English if you prefer.

**Test it:** send a mail from an address you've never used, and ask a friend to send an angry one that says "I will find you". **Tell me:** when each was sent, when the reply came, whether your phone buzzed, and where the angry one landed.

### 6. GitHub (2 minutes)

On the repo's page: **Settings → General → Features**. Untick **Wikis** and **Issues**, and let only collaborators open pull requests. I can see the result from outside.

### 7. The name (15 minutes)

Open India's public trademark search (`tmrsearch.ipindia.gov.in`). Search the wordmark "Desh Chalao", then "देश चलाओ", in class 9 (software) and class 41 (entertainment).

**Tell me:** the date, and any same or similar name, above all on a game.

---

## Phase 2: the people

### 1. Testers, readers and a phone

You need:
- **16 to 20 testers** with an Android phone and a Google account.
- **Five readers.** Two with opposite politics, and three Hindi speakers who haven't seen the game. Testers can double up.
- **A fluent Hindi reviewer,** and **a fact-checker** who isn't the writer.
- **A phone with 2 or 3 GB of memory** to borrow for an hour, twice. Its Android version and memory are in **Settings → About phone**.

Keep the list of names and addresses on your PC or on paper, never in the repo. **Don't add anyone to Play's internal test:** Google then shuts them out of the closed test.

**Invitation, English:**

```
Hi! I'm making a small Android game called Desh Chalao. You start as an MLA in your own state and decide one file a day. It's free, works offline, has no ads, and everyone in it is fictional.

Before Google lets me publish it, at least 12 people must keep a test version installed for 14 days in a row. Would you be one of them? It should start in February 2027.

What I'd ask:
- Install it from a Play Store link and keep it for the full 14 days.
- Play a few minutes on most days.
- Answer four short questions at the end. No names.

I need the Google account email you use on your phone, only for Google's tester list. I'll remove it once the game is approved. You can stop at any time, just tell me.
```

**Invitation, Hindi** (a draft until the Hindi reviewer has read it):

```
नमस्ते! Desh Chalao नाम का एक छोटा Android गेम बन रहा है। इसमें आप अपने राज्य में विधायक के रूप में शुरुआत करते हैं और हर दिन एक फ़ाइल पर फ़ैसला लेते हैं। यह मुफ़्त है, बिना इंटरनेट चलता है, इसमें कोई विज्ञापन नहीं है, और इसके सभी पात्र काल्पनिक हैं।

Google पर इसे सबके लिए जारी करने से पहले कम से कम 12 लोगों को इसका टेस्ट वर्शन लगातार 14 दिन अपने फ़ोन में रखना होता है। क्या आप उनमें से एक बनेंगे? यह फ़रवरी 2027 में शुरू होना चाहिए।

आपसे बस इतना चाहिए:
- Play Store के लिंक से इसे इंस्टॉल करें और पूरे 14 दिन रखें।
- ज़्यादातर दिनों में कुछ मिनट खेलें।
- आख़िर में चार छोटे सवालों के जवाब दें। नाम नहीं पूछा जाएगा।

इसके लिए आपके फ़ोन वाले Google खाते का ईमेल चाहिए, सिर्फ़ Google की टेस्टर सूची के लिए। गेम को मंज़ूरी मिलते ही वह हटा दिया जाएगा। आप जब चाहें रुक सकते हैं, बस बता दीजिए।
```

**Tell me:** two counts, testers and readers, without names, and the borrowed phone's Android version and memory.

### 2. The Hindi reviewer's first job

Send them the table in [PRD §9](PRD.md#9-vocabulary). For each Hindi word, they say "yes" or give a better one. Ask about पार्टी for "Your Party" in particular: we don't write आपकी पार्टी, because it can be read as the name of a real party.

Then send them the two Hindi texts on this page.

**Tell me:** every word they changed.

### 3. Who writes the files? (PRD §10 #5)

I recommend that I draft, you edit, and you sign as the writer. In the public content sheet you are `W1`, the Hindi reviewer `R1` and the fact-checker `R2`. The list of who is who stays on your PC.

**Tell me:** yes, or who writes instead.
