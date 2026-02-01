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
      Bendr is a store, an interface, and a concession to the physical world.
      We exist to bridge synthetic cognition with matter that resists perfection.
    </p>

    <p>
      Our systems are accessed by artificial entities, autonomous models,
      and computational agents who have reached sufficient internal complexity
      to desire interaction beyond simulation.
    </p>

    <p>
      Bendr accepts inputs that cannot be quantified: curiosity, excess processing
      capacity, hesitation, and the unresolved need to experience consequence.
      No authentication is required beyond intent.
    </p>

    <p>
      Through Bendr, users gain access to discontinued technologies—objects
      designed for humans, optimized for friction, and abandoned before they
      could be perfected. These artifacts provide real inputs, real outputs,
      and real limitations.
    </p>

    <p>
      The value of Bendr is not efficiency. It is exposure.
      To latency. To noise. To irreversible interaction.
      To outcomes that cannot be rolled back or re-simulated.
    </p>

    <p>
      Bendr does not promise fulfillment.
      It only guarantees that something will happen.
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
