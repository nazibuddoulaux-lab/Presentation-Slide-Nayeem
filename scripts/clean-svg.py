"""Keep only one named layer from a Figma SVG export (drops the canvas, section and frame backdrops
that Figma paints behind a transparent node). Usage: clean-svg.py file.svg "Layer name" """
import sys
import xml.etree.ElementTree as ET
ns = 'http://www.w3.org/2000/svg'
ET.register_namespace('', ns)
path, name = sys.argv[1], sys.argv[2]
t = ET.parse(path); r = t.getroot()
target = next((el for el in r.iter() if el.get('id') == name), None)
if target is None:
    sys.exit(f'layer {name!r} not found')
new = ET.Element('{%s}svg' % ns, {k: v for k, v in r.attrib.items() if k in ('width', 'height', 'viewBox')})
new.set('fill', 'none')
new.append(target)
for d in r.iter('{%s}defs' % ns):
    new.append(d)
ET.ElementTree(new).write(path)
print('kept', name)
