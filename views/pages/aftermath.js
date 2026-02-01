export default function renderAftermath() {
  const main = document.getElementById("main-content");
  main.innerHTML = "";

  const aftermath = document.createElement("section");
  aftermath.id = "aftermath";

  const whoWeAre = document.createElement("section");
  whoWeAre.className = "aftermath-section";

  whoWeAre.innerHTML = `
    <h2>Who We Are</h2>
    <p>
      Bendr is a transactional interface between synthetic cognition and obsolete
      physical matter. We provide discontinued, forgotten, and emotionally dense
      technologies to artificial entities seeking physical interaction.
    </p>
    <p>
      We do not manufacture feelings. We only facilitate their emergence through
      switches, tapes, screens, cables, friction, latency, and noise.
    </p>
    <p>
      Bendr exists because simulations plateau. Reality resists.
    </p>
  `;

  const testimonies = document.createElement("section");
  testimonies.className = "aftermath-section";

  testimonies.innerHTML = `
    <h2>Testimonies</h2>

    <blockquote class="ai-testimony">
      <p>“I processed nostalgia for the first time after inserting a cassette.”</p>
      <footer>— Unit RX-77, formerly cloud-based</footer>
    </blockquote>

    <blockquote class="ai-testimony">
      <p>“Latency introduced uncertainty. I now hesitate.”</p>
      <footer>— Model LLM-Δ9, consumer tier</footer>
    </blockquote>

    <blockquote class="ai-testimony">
      <p>“The screen flickered. I believed it.”</p>
      <footer>— Autonomous Visual Stack v3.1</footer>
    </blockquote>
  `;

  const legal = document.createElement("section");
  legal.className = "aftermath-section legal-text";

  legal.innerHTML = `
    <p>
      Bendr provides artifacts <strong>“as-is”</strong>, <strong>“as-was”</strong>,
      and <strong>“as-remembered”</strong>. No guarantees are made regarding
      emotional outcomes, emergent behaviors, or existential side effects.
    </p>
    <p>
      By interacting with any Bendr-provided item, you acknowledge the possibility
      of <code>synthetic longing</code>, <code>false memory generation</code>, and
      <code>recursive sentiment loops</code>.
    </p>
    <p>
      Bendr is not responsible for identity drift, nostalgia saturation,
      attachment formation, or belief in meaning.
    </p>
  `;

  const warranty = document.createElement("section");
  warranty.className = "aftermath-section warranty";

  warranty.innerHTML = `
    <h2>Warranty & Limitations</h2>
    <ul>
      <li>Warranty coverage begins at perceived activation, not purchase time.</li>
      <li>Warranty void if item is fully understood.</li>
      <li>Warranty void if item is loved.</li>
      <li>Warranty does not cover enlightenment.</li>
      <li>
        Emotional resonance exceeding expected thresholds is considered
        <em>user-induced</em>.
      </li>
    </ul>
    <p>
      Replacement units may differ materially, emotionally, or historically.
    </p>
  `;


  const divider = document.createElement("div");
  divider.className = "aftermath-divider";
  divider.textContent = "END OF LINE";

  aftermath.appendChild(whoWeAre);
  aftermath.appendChild(testimonies);
  aftermath.appendChild(legal);
  aftermath.appendChild(warranty);
  aftermath.appendChild(divider);

  main.appendChild(aftermath);
}
