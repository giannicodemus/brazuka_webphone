// Libraries
import { ref } from 'vue';
import { Icon } from '@iconify/vue';

// ATOMS
import Card from '../Layouts/atoms/Card.vue';
import Button from '../Layouts/atoms/Button.vue';
import Input from '../Layouts/atoms/Input.vue';
import Select from '../Layouts/atoms/Select.vue';
import TableHeader from '../Layouts/atoms/TableHeader.vue';
import TextInput from '../Layouts/atoms/TextInput.vue';
import Row from '../Layouts/atoms/Row.vue';

// MOLECULES
import DataTableHeader from '../Layouts/molecules/DataTableHeader.vue';
import TableRow from '../Layouts/molecules/TableRow.vue';
import ModalHeader from "../Layouts/molecules/ModalHeader.vue";
import ModalBody from '../Layouts/molecules/ModalBody.vue';
import ModalButtons from '../Layouts/molecules/ModalButtons.vue';
import FormContainer from '../Layouts/molecules/FormContainer.vue';

// ORGANISMS
import DataTable from '../Layouts/organisms/DataTable.vue';
import Modal from '../Layouts/organisms/Modal.vue';

const components = {
  Icon,

  // ATOMS
  Card,
  Button,
  Input,
  Select,
  TableHeader,
  TextInput,
  Row,

  // MOLECULES
  DataTableHeader,
  TableRow,
  ModalHeader,
  ModalBody,
  ModalButtons,
  FormContainer,

  // ORGANISMS
  DataTable,
  Modal,
};

export default {
  install(app) {
    // Registrar todos os componentes globalmente
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component);
    }

    // Disponibilizar ref globalmente se precisar
    app.config.globalProperties.$ref = ref;
  }
};
