import { useEffect, useState } from 'react';
import { Box as View, Button as Pressable, Text, css, styles, useViewport } from '../../layout';
import details from '../../details.json';
import { Action, Copy, Heading, Label, palette as c } from '../../ui';
import { BrandMark } from '../../brand-mark';
import { MyRiAura } from '../../my-riaura';
import { contact } from '../../contact';

const assessmentUrl = import.meta.env.VITE_ASSESSMENT_URL;
const roles = ['Individual', 'Parent', 'School or institution', 'Organisation', 'Researcher or partner', 'Media'];
const fields = [
  { key: 'name', label: 'Full name', placeholder: 'Your name', keyboardType: 'default' },
  { key: 'email', label: 'Email', placeholder: 'you@example.com', keyboardType: 'email-address' },
  { key: 'phone', label: 'Phone (optional)', placeholder: 'Country code and number', keyboardType: 'phone-pad' },
  { key: 'message', label: 'Message', placeholder: 'Tell us how we can help', keyboardType: 'default' },
] as const;

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [role, setRole] = useState(roles[0]);
  const [status, setStatus] = useState('');

  function openDraft() {
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim()) || !form.message.trim()) {
      setStatus('Enter your name, a valid email address and a message.');
      return;
    }
    const message = [form.message.trim(), '', form.name.trim(), form.email.trim(), role, form.phone.trim()].filter((line, index) => line || index === 1).join('\n');
    try {
      window.location.href = `mailto:${contact.email}?subject=RiAura%20enquiry&body=${encodeURIComponent(message)}`;
      setStatus(`Send your draft to ${contact.email} from your email app.`);
    } catch {
      setStatus(`Your email app could not open. You can write directly to ${contact.email}.`);
    }
  }

  function renderField(field: typeof fields[number]) {
    return <View key={field.key} style={s.field}>
      <Text style={s.fieldLabel}>{field.label}</Text>
      {field.key === 'message'
        ? <textarea aria-label={field.label} placeholder={field.placeholder} style={css([s.input, s.message])} value={form.message}
            onChange={event => setForm(current => ({ ...current, message: event.target.value }))}/>
        : <input aria-label={field.label} type={field.key === 'email' ? 'email' : field.key === 'phone' ? 'tel' : 'text'}
            placeholder={field.placeholder} style={css(s.input)} value={form[field.key]}
            onChange={event => setForm(current => ({ ...current, [field.key]: event.target.value }))}/>}

    </View>;
  }

  return <View style={s.form}>
    {fields.slice(0, 3).map(renderField)}
    <Text style={s.fieldLabel}>I am a</Text>
    <View style={s.options}>{roles.map(item => <Pressable aria-pressed={role === item} key={item}
      onClick={() => setRole(item)} style={[s.choice, role === item && s.chosen]}>
      <Text style={[s.choiceText, role === item && s.chosenText]}>{item}</Text>
    </Pressable>)}</View>
    {renderField(fields[3])}
    <Action label="Open email draft" onPress={openDraft} />
    {!!status && <Text aria-live="polite" style={s.fieldLabel}>{status}</Text>}
  </View>;
}

function getDetail(slug: string) {
  const entry = Object.prototype.hasOwnProperty.call(details, slug) ? details[slug as keyof typeof details] : undefined;
  const title = slug === 'contact' ? 'Talk to the RiAura team.' : slug === 'passport' ? 'Sample Cognitive Passport' : entry?.title ?? 'Page unavailable';
  return { entry, title };
}

export default function Detail({ slug }: { slug: string }) {
  const { width } = useViewport();
  const [expanded, setExpanded] = useState<string>();
  const { entry, title } = getDetail(slug);
  useEffect(() => { document.title = title + ' | RiAura'; }, [title]);
  return <main className="layout-box" style={s.safe}>
      <View style={s.wrap}>
        <BrandMark/>
        <Label>RiAura</Label>
        <Heading level={1} size={width >= 760 ? 68 : 43}>{title}</Heading>
        {slug === 'contact' && <>
          <Copy>Whether you are a parent, a school, an organisation or a researcher, we would like to hear from you.</Copy>
          <View style={s.options}>
            <Action label={contact.phoneLabel} href={contact.phoneHref} mode="plain" />
            <Action label={contact.email} href={`mailto:${contact.email}`} mode="plain" />
          </View>
          <ContactForm />
          <Copy>RiAura experiences support awareness and engagement. They are not a substitute for medical diagnosis, psychological evaluation or professional healthcare.</Copy>
        </>}
        {slug === 'assessment' && <View style={s.callout}>
          <Label>RiAura Assessment availability</Label>
          {assessmentUrl?.startsWith('https://') ? <Action label="Take the assessment" href={assessmentUrl as `https://${string}`} /> :
            <><Copy>Online assessment access has not been configured here. Contact the RiAura team for availability.</Copy><Action label="Ask about assessment access" href="/detail/contact" /></>}
          <Action label="View a sample Cognitive Passport" href="/detail/passport" mode="plain" />
        </View>}
        {slug === 'passport' && <View style={s.callout}>
          <Label>Illustrative example</Label>
          <Copy>A Cognitive Passport describes performance on selected tasks at a point in time. This sample contains no participant data.</Copy>
          <Copy>Attention · Focus on relevant information during a task.</Copy>
          <Copy>Memory · Recall information after a short interval.</Copy>
          <Copy>Decision-making · Choose among response options.</Copy>
          <Copy>Reasoning · Identify patterns and relationships.</Copy>
          <Copy>Context to consider · Sleep, environment and familiarity with the format can affect a session.</Copy>
          <Action label="RiAura Assessment details" href="/detail/assessment" mode="plain" />
        </View>}
        {slug==='my-riaura'?<MyRiAura wide={width>=760}/>:entry?.blocks.map((block, i) => {
          if (slug === 'faq' && block.includes('? ')) {
            const index = block.indexOf('? ') + 1;
            const question = block.slice(0, index);
            return <View key={block} style={s.faq}>
              <Action label={question} mode="plain" expanded={expanded === question}
                onPress={() => setExpanded(expanded === question ? undefined : question)} />
              {expanded === question && <Copy>{block.slice(index + 1)}</Copy>}
            </View>;
          }
          return <Copy key={i}>{block}</Copy>;
        })}
        {slug === 'events' && <Copy>New event dates and registration details will appear here when confirmed.</Copy>}
        {slug === 'learn' && <>
          <Action label="WHO physical activity guidance" href="https://www.who.int/news-room/fact-sheets/detail/physical-activity" mode="plain" />
          <Action label="NINDS sleep and learning" href="https://www.ninds.nih.gov/sites/default/files/2025-05/understanding-sleep.pdf" mode="plain" />
          <Action label="Read our research standards" href="/detail/research" mode="plain" />
        </>}
        {slug && ['families', 'schools', 'workplaces', 'labs'].includes(slug) && <Action label="Talk to our team" href="/detail/contact" />}
      </View>
  </main>;
}

const s = styles({
  safe: { flex: 1, backgroundColor: c.paper },
  wrap: { alignSelf: 'center', width: '100%', maxWidth: 880, paddingHorizontal: 24, paddingTop: 27, paddingBottom: 60, gap: 18 },
  callout: { padding: 20, backgroundColor: c.sage, gap: 12, borderRadius: 6 },
  faq: { gap: 10 },
  form: { gap: 13, padding: 18, backgroundColor: c.sage, borderRadius: 6 },
  field: { gap: 5 },
  fieldLabel: { color: c.forest, fontWeight: '700', fontSize: 14 },
  input: { minHeight: 48, padding: 11, fontSize: 16, color: c.ink, backgroundColor: c.paper, borderColor: '#9AAA9E', borderWidth: 1, borderRadius: 4 },
  message: { minHeight: 120, resize: 'vertical' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { padding: 10, minHeight: 44, borderColor: '#9AAA9E', borderWidth: 1, borderRadius: 4, justifyContent: 'center' },
  chosen: { backgroundColor: c.forest },
  choiceText: { color: c.forest },
  chosenText: { color: '#FFF' },
});
